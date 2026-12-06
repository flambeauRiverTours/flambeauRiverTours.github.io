metadata description = 'The custom role that lets the assistant\'s Function send its daily summary email, and update the settings of its one Communication Services resource, not its keys. Deployed once by hand (api/README.md): the deploy identity can\'t create role definitions.'

// Write is the least that sends: Communication Services checks Read and Write.
// It reaches acs-jtassistant only; each deploy resets what main.bicep declares.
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
