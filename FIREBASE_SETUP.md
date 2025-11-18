# Firebase Setup Guide

## Configuration

Your Firebase project has been configured with the following credentials:

- **Project ID**: socks-b72e8
- **Auth Domain**: socks-b72e8.firebaseapp.com
- **Storage Bucket**: socks-b72e8.firebasestorage.app

## Services Enabled

The following Firebase services have been configured:

1. **Firestore Database** - For storing products, orders, and contact information
2. **Storage** - For storing product images and team logos
3. **Authentication** - For user management (ready for future use)
4. **Analytics** - For tracking website usage

## Database Structure

### Collections

1. **products** - Product information
   - Fields: name, description, imageUrl, category, colors, materials, features

2. **orders** - Customer orders
   - Fields: customerInfo, items, totalAmount, status, createdAt

3. **contacts** - Contact form submissions
   - Fields: name, email, phone, message, subject, status, createdAt

4. **teams** - Team order requests
   - Fields: teamName, contactPerson, email, phone, sport, playerCount, colors, logo, specialRequirements, status, createdAt

## Initial Data

The application will automatically seed the database with initial product data when first loaded if the database is empty.

## Security Rules

Make sure to configure appropriate Firestore security rules in the Firebase Console:

```javascript
// Example rules (adjust as needed)
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to products
    match /products/{document} {
      allow read: if true;
      allow write: if false; // Only allow admin writes
    }
    
    // Allow write access to contacts and orders
    match /contacts/{document} {
      allow create: if true;
      allow read, update, delete: if false; // Only allow admin access
    }
    
    match /orders/{document} {
      allow create: if true;
      allow read, update, delete: if false; // Only allow admin access
    }
    
    match /teams/{document} {
      allow create: if true;
      allow read, update, delete: if false; // Only allow admin access
    }
  }
}
```

## Storage Rules

Configure storage rules for image uploads:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if false; // Only allow admin uploads for now
    }
  }
}
```

## Usage

The Firebase services are now integrated into your application:

- Products are loaded from Firestore
- Contact forms will be saved to Firestore
- Team order requests will be saved to Firestore
- Analytics will track user interactions

## Next Steps

1. Set up Firestore security rules in Firebase Console
2. Configure Storage rules for image uploads
3. Test the contact form functionality
4. Add admin panel for managing products and orders (optional)
