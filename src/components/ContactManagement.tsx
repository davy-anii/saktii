import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  TextInput,
  Alert,
  Modal,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, GRADIENTS } from '@constants/theme';

interface Guardian {
  id: string;
  name: string;
  phone: string;
  email?: string;
  relationship: string;
  photoUri?: string;
  isPrimary: boolean;
  isActive: boolean;
  lastSeen?: string;
}

interface ContactManagementProps {
  onGuardiansUpdate?: (guardians: Guardian[]) => void;
}

const RELATIONSHIP_OPTIONS = [
  'Parent',
  'Spouse',
  'Sibling',
  'Child',
  'Friend',
  'Colleague',
  'Other'
];

export const ContactManagement = ({ onGuardiansUpdate }: ContactManagementProps) => {
  const [guardians, setGuardians] = React.useState<Guardian[]>([]);
  const [showAddModal, setShowAddModal] = React.useState(false);
  const [editingGuardian, setEditingGuardian] = React.useState<Guardian | null>(null);
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    email: '',
    relationship: '',
  });

  React.useEffect(() => {
    loadGuardians();
  }, []);

  const loadGuardians = async () => {
    try {
      // Load guardians from storage or API
      const mockGuardians: Guardian[] = [
        {
          id: '1',
          name: 'Mom',
          phone: '+1234567890',
          email: 'mom@example.com',
          relationship: 'Parent',
          isPrimary: true,
          isActive: true,
          lastSeen: '2 minutes ago',
        },
        {
          id: '2',
          name: 'John Smith',
          phone: '+1987654321',
          relationship: 'Friend',
          isPrimary: false,
          isActive: true,
          lastSeen: '1 hour ago',
        },
      ];
      
      setGuardians(mockGuardians);
      onGuardiansUpdate?.(mockGuardians);
    } catch (error) {
      console.error('Error loading guardians:', error);
    }
  };

  const openAddModal = () => {
    setFormData({ name: '', phone: '', email: '', relationship: '' });
    setEditingGuardian(null);
    setShowAddModal(true);
  };

  const openEditModal = (guardian: Guardian) => {
    setFormData({
      name: guardian.name,
      phone: guardian.phone,
      email: guardian.email || '',
      relationship: guardian.relationship,
    });
    setEditingGuardian(guardian);
    setShowAddModal(true);
  };

  const saveGuardian = async () => {
    if (!formData.name.trim() || !formData.phone.trim() || !formData.relationship) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      const newGuardian: Guardian = {
        id: editingGuardian?.id || Date.now().toString(),
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || undefined,
        relationship: formData.relationship,
        isPrimary: guardians.length === 0,
        isActive: true,
      };

      let updatedGuardians;
      if (editingGuardian) {
        updatedGuardians = guardians.map((g) =>
          g.id === editingGuardian.id ? { ...g, ...newGuardian } : g
        );
      } else {
        if (guardians.length >= 5) {
          Alert.alert('Limit Reached', 'You can add up to 5 guardians maximum');
          return;
        }
        updatedGuardians = [...guardians, newGuardian];
      }

      setGuardians(updatedGuardians);
      onGuardiansUpdate?.(updatedGuardians);
      setShowAddModal(false);
      
      Alert.alert(
        'Success',
        `Guardian ${editingGuardian ? 'updated' : 'added'} successfully`
      );
    } catch (error) {
      console.error('Error saving guardian:', error);
      Alert.alert('Error', 'Failed to save guardian');
    }
  };

  const deleteGuardian = (guardianId: string) => {
    Alert.alert(
      'Delete Guardian',
      'Are you sure you want to remove this guardian?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedGuardians = guardians.filter((g) => g.id !== guardianId);
            
            // If we deleted the primary guardian, make the first remaining one primary
            if (updatedGuardians.length > 0 && !updatedGuardians.some(g => g.isPrimary)) {
              updatedGuardians[0].isPrimary = true;
            }
            
            setGuardians(updatedGuardians);
            onGuardiansUpdate?.(updatedGuardians);
          },
        },
      ]
    );
  };

  const setPrimaryGuardian = (guardianId: string) => {
    const updatedGuardians = guardians.map((g) => ({
      ...g,
      isPrimary: g.id === guardianId,
    }));
    
    setGuardians(updatedGuardians);
    onGuardiansUpdate?.(updatedGuardians);
    
    Alert.alert('Success', 'Primary guardian updated');
  };

  const testContact = (guardian: Guardian) => {
    Alert.alert(
      'Test Contact',
      `Send a test message to ${guardian.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send SMS',
          onPress: () => {
            Alert.alert('Test Sent', `Test SMS sent to ${guardian.name}`);
          },
        },
        {
          text: 'Call',
          onPress: () => {
            Alert.alert('Calling', `Calling ${guardian.name}...`);
          },
        },
      ]
    );
  };

  const renderGuardianCard = (guardian: Guardian) => (
    <View key={guardian.id} style={styles.guardianCard}>
      <View style={styles.guardianHeader}>
        <View style={styles.guardianInfo}>
          <View style={styles.guardianAvatar}>
            {guardian.photoUri ? (
              <Image source={{ uri: guardian.photoUri }} style={styles.avatarImage} />
            ) : (
              <Ionicons name="person" size={24} color="#FFFFFF" />
            )}
          </View>
          
          <View style={styles.guardianDetails}>
            <View style={styles.guardianNameRow}>
              <Text style={styles.guardianName}>{guardian.name}</Text>
              {guardian.isPrimary && (
                <View style={styles.primaryBadge}>
                  <Text style={styles.primaryBadgeText}>PRIMARY</Text>
                </View>
              )}
            </View>
            
            <Text style={styles.guardianRelationship}>{guardian.relationship}</Text>
            <Text style={styles.guardianPhone}>{guardian.phone}</Text>
            
            {guardian.lastSeen && (
              <Text style={styles.guardianLastSeen}>
                Last seen: {guardian.lastSeen}
              </Text>
            )}
          </View>
        </View>
        
        <View style={styles.guardianActions}>
          <Pressable
            style={[styles.actionBtn, styles.callBtn]}
            onPress={() => testContact(guardian)}
          >
            <Ionicons name="call" size={16} color="#FFFFFF" />
          </Pressable>
          
          <Pressable
            style={[styles.actionBtn, styles.editBtn]}
            onPress={() => openEditModal(guardian)}
          >
            <Ionicons name="pencil" size={16} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
      
      <View style={styles.guardianFooter}>
        <Pressable
          style={styles.footerBtn}
          onPress={() => setPrimaryGuardian(guardian.id)}
        >
          <Ionicons 
            name={guardian.isPrimary ? "star" : "star-outline"} 
            size={16} 
            color={guardian.isPrimary ? COLORS.warning : COLORS.textSecondary} 
          />
          <Text style={styles.footerBtnText}>
            {guardian.isPrimary ? 'Primary' : 'Make Primary'}
          </Text>
        </Pressable>
        
        <Pressable
          style={[styles.footerBtn, styles.deleteBtn]}
          onPress={() => deleteGuardian(guardian.id)}
        >
          <Ionicons name="trash-outline" size={16} color={COLORS.error} />
          <Text style={[styles.footerBtnText, styles.deleteBtnText]}>Remove</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={GRADIENTS.primary} style={styles.header}>
        <Text style={styles.headerTitle}>Guardian Contacts</Text>
        <Text style={styles.headerSubtitle}>
          {guardians.length}/5 guardians added
        </Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Add Guardian Button */}
        <Pressable style={styles.addButton} onPress={openAddModal}>
          <LinearGradient colors={GRADIENTS.primary} style={styles.addGradient}>
            <Ionicons name="add-circle" size={24} color="#FFFFFF" />
            <Text style={styles.addButtonText}>Add New Guardian</Text>
          </LinearGradient>
        </Pressable>

        {/* Guardians List */}
        {guardians.map(renderGuardianCard)}

        {/* Empty State */}
        {guardians.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={64} color={COLORS.textSecondary} />
            <Text style={styles.emptyTitle}>No Guardians Added</Text>
            <Text style={styles.emptyText}>
              Add trusted contacts who can track your location and receive emergency alerts.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Add/Edit Guardian Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Pressable onPress={() => setShowAddModal(false)}>
              <Ionicons name="close" size={24} color={COLORS.text} />
            </Pressable>
            
            <Text style={styles.modalTitle}>
              {editingGuardian ? 'Edit Guardian' : 'Add Guardian'}
            </Text>
            
            <Pressable onPress={saveGuardian}>
              <Text style={styles.saveButton}>Save</Text>
            </Pressable>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                placeholder="Enter guardian's name"
                autoCapitalize="words"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Phone Number *</Text>
              <TextInput
                style={styles.input}
                value={formData.phone}
                onChangeText={(text) => setFormData({ ...formData, phone: text })}
                placeholder="+1234567890"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
                placeholder="guardian@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Relationship *</Text>
              <View style={styles.relationshipGrid}>
                {RELATIONSHIP_OPTIONS.map((relation) => (
                  <Pressable
                    key={relation}
                    style={[
                      styles.relationshipChip,
                      formData.relationship === relation && styles.relationshipChipSelected,
                    ]}
                    onPress={() => setFormData({ ...formData, relationship: relation })}
                  >
                    <Text
                      style={[
                        styles.relationshipChipText,
                        formData.relationship === relation && styles.relationshipChipTextSelected,
                      ]}
                    >
                      {relation}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    padding: 24,
    paddingTop: 48,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  addButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  addGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  guardianCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  guardianHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  guardianInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  guardianAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  guardianDetails: {
    flex: 1,
  },
  guardianNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  guardianName: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginRight: 8,
  },
  primaryBadge: {
    backgroundColor: COLORS.warning,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  primaryBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  guardianRelationship: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '600',
    marginBottom: 2,
  },
  guardianPhone: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'monospace',
    marginBottom: 2,
  },
  guardianLastSeen: {
    fontSize: 12,
    color: COLORS.success,
  },
  guardianActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callBtn: {
    backgroundColor: COLORS.success,
  },
  editBtn: {
    backgroundColor: COLORS.info,
  },
  guardianFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  footerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footerBtnText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  deleteBtn: {},
  deleteBtnText: {
    color: COLORS.error,
  },
  emptyState: {
    alignItems: 'center',
    padding: 48,
    marginTop: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 48,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  saveButton: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: COLORS.text,
  },
  relationshipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  relationshipChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  relationshipChipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  relationshipChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  relationshipChipTextSelected: {
    color: '#FFFFFF',
  },
});