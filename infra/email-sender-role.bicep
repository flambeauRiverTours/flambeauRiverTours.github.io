metadata description = 'The custom role that lets the assistant\'s Function send its daily summary email, and nothing more. Deployed once by hand (api/README.md): the deploy identity can\'t create role definitions.'

// The only built-in role, Communication and Email Service Owner, can also list and regenerate the access keys, delete
// the service and manage the Email Service and its domains. Sending has no data action: Communication Services checks
// these two control-plane actions; Microsoft's Entra ID custom-role guide (SMTP) lists both (checked 2026-12-06).
// Write is accepted although it reaches further: it can update this one resource (its linked domains, disableLocalAuth,
// tags), though not read or regenerate its keys; the assignment is scoped to acs-jtassistant only, and each deploy puts
// its properties back.
// main.bicep assigns the role by the same GUID, so the seed below must match its emailSenderRoleId
resource emailSender 'Microsoft.Authorization/roleDefinitions@2022-04-01' = {
  name: guid(resourceGroup().id, 'assistant-email-sender')
  properties: {
    roleName: 'Assistant Email Sender (${resourceGroup().name})'
    description: 'Sends email through a Communication Services resource with Microsoft Entra ID. No keys and no deleting; it can update the resource itself, which sending requires.'
    type: 'CustomRole'
    permissions: [
      {
        actions: [
          'Microsoft.Communication/CommunicationServices/Read'
          'Microsoft.Communication/CommunicationServices/Write'
        ]
      }
    ]
    assignableScopes: [
      resourceGroup().id
    ]
  }
}

@description('The role\'s ID, which the deploy identity\'s role-assignment condition must allow.')
output roleDefinitionId string = emailSender.name
