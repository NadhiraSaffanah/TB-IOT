import { OAuth2Client } from 'google-auth-library';
import { config } from '../config/env.js';

const client = new OAuth2Client(config.googleClientId);

export async function verifyGoogleToken(credential) {
  const ticket = await client.verifyIdToken({
    idToken: credential,
    audience: config.googleClientId,
  });

  const payload = ticket.getPayload();

  return {
    googleId: payload['sub'],
    email: payload['email'],
    name: payload['name'],
    picture: payload['picture'],
  };
}