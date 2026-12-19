export const environment = {
  production: true,
  apiUrl: 'https://localhost:7003',
  msal: {
    clientId: '14ce6224-6ad1-4ac6-9810-2f2c7fa620bc',
    authority: 'https://login.microsoftonline.com/848900f8-bab1-4188-a564-026d53899f7a',
    redirectUri: 'http://localhost:4200'
  },
  api: {
    baseUrl: 'https://localhost:7003/api',
    scopes: ['api://44d569cd-a113-4bdf-b4cb-ae5d3c81402c/access_as_user']
  }
};
