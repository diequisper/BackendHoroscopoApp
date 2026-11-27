import { Module } from '@nestjs/common';
import { FirebaseService } from './Firebase.service';
import * as admin from 'firebase-admin'

@Module({
  providers: [
    {
      provide : 'FIREBASE_ADMIN',
      useFactory : () => {
          if (admin.apps.length === 0) {
            admin.initializeApp({
              projectId: process.env.FIREBASE_PROJECT_ID
            });
          }

          return admin;
        },
    },
    FirebaseService
  ],
  exports : ['FIREBASE_ADMIN', FirebaseService]
})

export class FirebaseModule {}
