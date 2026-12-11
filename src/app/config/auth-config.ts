import { AuthConfig } from "angular-oauth2-oidc";


export const authConfig: AuthConfig = {
    loginUrl: 'http://localhost:8000/o/authorize/',
    tokenEndpoint: 'http://localhost:8000/o/token/',
    redirectUri: 'http://localhost:4200/callback',
    clientId: 'NlFnexHWxclWy5FcXXTnZt4ksFWVA4ERGRWUAuz4',
    responseType: 'code',
    scope: 'read write',
    requireHttps: false,
    oidc: false   
}

// HLmC8xypkD3gnXKDyZsPTRB8lJRbuitSMNhkxzrX7mmSqe2bUz7xjCV0R7zVo9xuL2wmbP06YDDP9mNS9n25ZiAmmbzHAQr1GBDsd6lC74oC1tCT8pxyAVL3EVNUx2oy