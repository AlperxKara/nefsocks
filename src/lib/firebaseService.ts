import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy,
  limit,
  startAfter,
  DocumentSnapshot,
  QueryDocumentSnapshot
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from './firebase';
import { Product, SiteImage, ImageUploadData, SiteContentEntry } from '../types';

// Collection names
export const COLLECTIONS = {
  PRODUCTS: 'products',
  ORDERS: 'orders',
  CONTACTS: 'contacts',
  TEAMS: 'teams',
  SITE_IMAGES: 'siteImages',
  SITE_CONTENT: 'siteContent'
} as const;

// Product Service
export class ProductService {
  private static collection = collection(db, COLLECTIONS.PRODUCTS);

  // Get all products
  static async getAllProducts(): Promise<Product[]> {
    try {
      const snapshot = await getDocs(this.collection);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Product[];
    } catch (error) {
      console.error('Error getting products:', error);
      throw error;
    }
  }

  // Get products by category
  static async getProductsByCategory(category: string): Promise<Product[]> {
    try {
      const q = query(
        this.collection,
        where('category', '==', category),
        orderBy('name')
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Product[];
    } catch (error) {
      console.error('Error getting products by category:', error);
      throw error;
    }
  }

  // Get single product
  static async getProduct(id: string): Promise<Product | null> {
    try {
      const docRef = doc(this.collection, id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        return {
          id: docSnap.id,
          ...docSnap.data()
        } as Product;
      }
      return null;
    } catch (error) {
      console.error('Error getting product:', error);
      throw error;
    }
  }

  // Add new product
  static async addProduct(product: Omit<Product, 'id'>): Promise<string> {
    try {
      const docRef = await addDoc(this.collection, product);
      return docRef.id;
    } catch (error) {
      console.error('Error adding product:', error);
      throw error;
    }
  }

  // Update product
  static async updateProduct(id: string, product: Partial<Product>): Promise<void> {
    try {
      const docRef = doc(this.collection, id);
      await updateDoc(docRef, product);
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  }

  // Delete product
  static async deleteProduct(id: string): Promise<void> {
    try {
      const docRef = doc(this.collection, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }
}

// Storage Service
export class StorageService {
  // Upload image
  static async uploadImage(file: File, path: string): Promise<string> {
    try {
      const storageRef = ref(storage, path);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      return downloadURL;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
  }

  // Delete image
  static async deleteImage(path: string): Promise<void> {
    try {
      const imageRef = ref(storage, path);
      await deleteObject(imageRef);
    } catch (error) {
      console.error('Error deleting image:', error);
      throw error;
    }
  }
}

// Contact Service
export class ContactService {
  private static collection = collection(db, COLLECTIONS.CONTACTS);

  // Submit contact form
  static async submitContact(data: {
    name: string;
    email: string;
    phone?: string;
    message: string;
    subject?: string;
  }): Promise<string> {
    try {
      const docRef = await addDoc(this.collection, {
        ...data,
        createdAt: new Date(),
        status: 'new'
      });
      return docRef.id;
    } catch (error) {
      console.error('Error submitting contact:', error);
      throw error;
    }
  }
}

// Team Service
export class TeamService {
  private static collection = collection(db, COLLECTIONS.TEAMS);

  // Submit team order request
  static async submitTeamOrder(data: {
    teamName: string;
    contactPerson: string;
    email: string;
    phone: string;
    sport: string;
    playerCount: number;
    colors: string[];
    logo?: string;
    specialRequirements?: string;
  }): Promise<string> {
    try {
      const docRef = await addDoc(this.collection, {
        ...data,
        createdAt: new Date(),
        status: 'pending'
      });
      return docRef.id;
    } catch (error) {
      console.error('Error submitting team order:', error);
      throw error;
    }
  }
}

// Order Service
export class OrderService {
  private static collection = collection(db, COLLECTIONS.ORDERS);

  // Submit order
  static async submitOrder(data: {
    customerInfo: {
      name: string;
      email: string;
      phone: string;
      address: string;
    };
    items: Array<{
      productId: string;
      quantity: number;
      size?: string;
      color?: string;
    }>;
    totalAmount: number;
    notes?: string;
  }): Promise<string> {
    try {
      const docRef = await addDoc(this.collection, {
        ...data,
        createdAt: new Date(),
        status: 'pending',
        orderNumber: `ORD-${Date.now()}`
      });
      return docRef.id;
    } catch (error) {
      console.error('Error submitting order:', error);
      throw error;
    }
  }
}

// Site Image Service
export class SiteImageService {
  private static collection = collection(db, COLLECTIONS.SITE_IMAGES);

  // Get all site images
  static async getAllImages(): Promise<SiteImage[]> {
    try {
      const snapshot = await getDocs(this.collection);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date()
      })) as SiteImage[];
    } catch (error) {
      console.error('Error getting site images:', error);
      throw error;
    }
  }

  // Get images by type
  static async getImagesByType(type: SiteImage['type']): Promise<SiteImage[]> {
    try {
      console.log('Getting images by type:', type);
      const q = query(
        this.collection,
        where('type', '==', type),
        where('isActive', '==', true)
      );
      const snapshot = await getDocs(q);
      console.log('Query snapshot size:', snapshot.docs.length);
      
      const images = snapshot.docs.map(doc => {
        const data = doc.data();
        console.log('Document data:', doc.id, data);
        return {
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
          updatedAt: data.updatedAt?.toDate() || new Date()
        };
      }) as SiteImage[];
      
      console.log('Mapped images:', images);
      
      // Sort by createdAt in descending order
      const sortedImages = images.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      console.log('Sorted images:', sortedImages);
      
      return sortedImages;
    } catch (error) {
      console.error('Error getting images by type:', error);
      throw error;
    }
  }

  // Get active logo
  static async getActiveLogo(): Promise<SiteImage | null> {
    try {
      const q = query(
        this.collection,
        where('type', '==', 'logo'),
        where('isActive', '==', true)
      );
      const snapshot = await getDocs(q);
      
      if (snapshot.empty) {
        return null;
      }
      
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date()
      })) as SiteImage[];

      const sorted = docs.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
      return sorted[0];
    } catch (error) {
      console.error('Error getting active logo:', error);
      throw error;
    }
  }

  // Add new site image
  static async addImage(imageData: ImageUploadData): Promise<string> {
    try {
      console.log('Adding image with data:', imageData);
      
      // Upload file to storage
      const timestamp = Date.now();
      const fileName = `${imageData.type}_${timestamp}_${imageData.file.name}`;
      const storagePath = `site-images/${imageData.type}/${fileName}`;
      
      console.log('Uploading to storage path:', storagePath);
      const imageUrl = await StorageService.uploadImage(imageData.file, storagePath);
      console.log('Image uploaded to storage, URL:', imageUrl);
      
      // Save image metadata to Firestore
      const imageDoc = {
        name: imageData.name,
        type: imageData.type,
        url: imageUrl,
        alt: imageData.alt,
        description: imageData.description || '',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      console.log('Saving to Firestore:', imageDoc);
      const docRef = await addDoc(this.collection, imageDoc);
      console.log('Document created with ID:', docRef.id);
      
      return docRef.id;
    } catch (error) {
      console.error('Error adding site image:', error);
      throw error;
    }
  }

  // Update site image
  static async updateImage(id: string, updates: Partial<SiteImage>): Promise<void> {
    try {
      const docRef = doc(this.collection, id);
      await updateDoc(docRef, {
        ...updates,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating site image:', error);
      throw error;
    }
  }

  // Delete site image
  static async deleteImage(id: string): Promise<void> {
    try {
      // Get image data first to delete from storage
      const docRef = doc(this.collection, id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const imageData = docSnap.data() as SiteImage;
        
        // Delete from storage
        try {
          const url = new URL(imageData.url);
          const path = decodeURIComponent(url.pathname.split('/o/')[1].split('?')[0]);
          await StorageService.deleteImage(path);
        } catch (storageError) {
          console.warn('Could not delete from storage:', storageError);
        }
        
        // Delete from Firestore
        await deleteDoc(docRef);
      }
    } catch (error) {
      console.error('Error deleting site image:', error);
      throw error;
    }
  }

  // Set image as active (deactivate others of same type)
  static async setImageActive(id: string, type: SiteImage['type']): Promise<void> {
    try {
      // First, deactivate all images of the same type
      const q = query(
        this.collection,
        where('type', '==', type),
        where('isActive', '==', true)
      );
      const snapshot = await getDocs(q);
      
      const batch = [];
      snapshot.docs.forEach(doc => {
        batch.push(updateDoc(doc.ref, { isActive: false }));
      });
      
      await Promise.all(batch);
      
      // Then activate the selected image
      const docRef = doc(this.collection, id);
      await updateDoc(docRef, { 
        isActive: true,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error setting image active:', error);
      throw error;
    }
  }
}

// Site Content Service
export class SiteContentService {
  private static collection = collection(db, COLLECTIONS.SITE_CONTENT);

  static async getAll(): Promise<SiteContentEntry[]> {
    try {
      const snapshot = await getDocs(this.collection);
      return snapshot.docs.map(d => {
        const data = d.data() as any;
        return {
          id: d.id,
          key: data.key,
          value: data.value,
          note: data.note || '',
          createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(),
          updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : new Date()
        } as SiteContentEntry;
      });
    } catch (error) {
      console.error('Error getting site content:', error);
      throw error;
    }
  }

  static async getByKey(key: string): Promise<SiteContentEntry | null> {
    try {
      const q = query(this.collection, where('key', '==', key), limit(1));
      const snapshot = await getDocs(q);
      if (snapshot.empty) return null;
      const d = snapshot.docs[0];
      const data = d.data() as any;
      return {
        id: d.id,
        key: data.key,
        value: data.value,
        note: data.note || '',
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(),
        updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : new Date()
      } as SiteContentEntry;
    } catch (error) {
      console.error('Error getting site content by key:', error);
      throw error;
    }
  }

  static async upsertByKey(params: { key: string; value: string; note?: string }): Promise<string> {
    try {
      const existing = await this.getByKey(params.key);
      if (existing) {
        const docRef = doc(this.collection, existing.id);
        await updateDoc(docRef, {
          value: params.value,
          note: params.note || existing.note || '',
          updatedAt: new Date()
        });
        return existing.id;
      }
      const newDoc = await addDoc(this.collection, {
        key: params.key,
        value: params.value,
        note: params.note || '',
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return newDoc.id;
    } catch (error) {
      console.error('Error upserting site content:', error);
      throw error;
    }
  }

  static async update(id: string, updates: Partial<Pick<SiteContentEntry, 'value' | 'note'>>): Promise<void> {
    try {
      const docRef = doc(this.collection, id);
      await updateDoc(docRef, { ...updates, updatedAt: new Date() });
    } catch (error) {
      console.error('Error updating site content:', error);
      throw error;
    }
  }

  static async delete(id: string): Promise<void> {
    try {
      const docRef = doc(this.collection, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Error deleting site content:', error);
      throw error;
    }
  }
}
