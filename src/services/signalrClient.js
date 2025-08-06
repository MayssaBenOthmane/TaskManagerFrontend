import * as signalR from '@microsoft/signalr';

const connection = new signalR.HubConnectionBuilder()
  .withUrl('https://localhost:6001/notificationHub', {
    withCredentials: true,
  })
  .withAutomaticReconnect()
  .build();

export const startConnection = async (onReceive) => {
  connection.on('ReceiveNotification', (message) => {
    onReceive(message);
  });

  try {
    await connection.start();
    console.log('SignalR connected');
  } catch (err) {
    console.error('SignalR connection error:', err);
    setTimeout(() => startConnection(onReceive), 5000);
  }
};

export const stopConnection = () => {
  connection.stop();
};
