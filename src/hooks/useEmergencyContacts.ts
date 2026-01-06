import { useState, useEffect } from 'react';
import { contactsService } from '@services/supabase';
import { EmergencyContact } from '@/src/types';
import { useAuth } from '@contexts/AuthContext';

export const useEmergencyContacts = () => {
  const { user } = useAuth();
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      loadContacts();
    }
  }, [user]);

  const loadContacts = async () => {
    if (!user) return;
    
    setLoading(true);
    setError(null);
    try {
      const data = await contactsService.getContacts(user.id);
      setContacts(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  const addContact = async (contact: Omit<EmergencyContact, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) throw new Error('User not authenticated');
    
    setLoading(true);
    setError(null);
    try {
      const newContact = await contactsService.addContact({
        ...contact,
        user_id: user.id,
        created_at: new Date().toISOString(),
      });
      setContacts((prev) => [...prev, newContact]);
      return newContact;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add contact');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateContact = async (contactId: string, updates: Partial<EmergencyContact>) => {
    setLoading(true);
    setError(null);
    try {
      const updated = await contactsService.updateContact(contactId, updates);
      setContacts((prev) =>
        prev.map((contact) => (contact.id === contactId ? updated : contact))
      );
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update contact');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteContact = async (contactId: string) => {
    setLoading(true);
    setError(null);
    try {
      await contactsService.deleteContact(contactId);
      setContacts((prev) => prev.filter((contact) => contact.id !== contactId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete contact');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const setPrimaryContact = async (contactId: string) => {
    setLoading(true);
    setError(null);
    try {
      // First, set all contacts to non-primary
      const updatePromises = contacts.map((contact) =>
        contact.isPrimary
          ? contactsService.updateContact(contact.id, { is_primary: false })
          : Promise.resolve()
      );
      await Promise.all(updatePromises);

      // Then set the selected contact as primary
      await contactsService.updateContact(contactId, { is_primary: true });
      
      // Refresh contacts
      await loadContacts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to set primary contact');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    contacts,
    loading,
    error,
    loadContacts,
    addContact,
    updateContact,
    deleteContact,
    setPrimaryContact,
  };
};
