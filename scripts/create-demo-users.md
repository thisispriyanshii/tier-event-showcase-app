# Demo Users Setup Guide

## Creating Demo Users in Clerk

Follow these steps to create demo users for each tier:

### 1. Access Clerk Dashboard
- Go to your Clerk Dashboard
- Navigate to "Users" section

### 2. Create Demo Users

#### Free Tier User
- **Email**: `demo-free@example.com`
- **Password**: `demo123456`
- **Metadata**: 
  ```json
  {
    "tier": "free"
  }
  ```

#### Silver Tier User
- **Email**: `demo-silver@example.com`
- **Password**: `demo123456`
- **Metadata**: 
  ```json
  {
    "tier": "silver"
  }
  ```

#### Gold Tier User
- **Email**: `demo-gold@example.com`
- **Password**: `demo123456`
- **Metadata**: 
  ```json
  {
    "tier": "gold"
  }
  ```

#### Platinum Tier User
- **Email**: `demo-platinum@example.com`
- **Password**: `demo123456`
- **Metadata**: 
  ```json
  {
    "tier": "platinum"
  }
  ```

### 3. Steps in Clerk Dashboard

1. Click "Add User"
2. Enter the email address
3. Set the password
4. In the "Public metadata" section, add the tier information
5. Save the user
6. Repeat for all 4 demo users

### 4. Alternative: Use Clerk API

You can also create users programmatically using Clerk's API:

```bash
# Example for creating a demo user
curl -X POST https://api.clerk.com/v1/users \
  -H "Authorization: Bearer YOUR_CLERK_SECRET_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "email_address": ["demo-free@example.com"],
    "password": "demo123456",
    "public_metadata": {
      "tier": "free"
    }
  }'
```

### 5. Testing the Demo Users

1. Start your development server
2. Go to the sign-in page
3. Use any of the demo credentials above
4. Verify that users can only see events for their tier level
5. Test the tier upgrade functionality

## Notes

- These are demo credentials for testing purposes only
- In production, you would use real user registration
- The tier metadata is used by the application to filter events
- Users can upgrade their tier using the in-app upgrade buttons 