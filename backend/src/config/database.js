const mysql = require('mysql2');

// Create connection with fallback options
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',        // Ganti jika berbeda
  password: '',        // Ganti dengan password MySQL Anda
  database: 'tokocakrawala',
  charset: 'utf8mb4',
  timezone: 'local',
  connectTimeout: 60000,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true,
  multipleStatements: false
});

// Handle connection with retry
const connectWithRetry = () => {
  connection.connect((err) => {
    if (err) {
      console.error('❌ Database connection failed:', err.message);
      console.log('🔄 Retrying in 5 seconds...');
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log('✅ Connected to MySQL database: tokocakrawala');
      
      // Test query
      connection.execute('SELECT 1 + 1 as result', (err, results) => {
        if (err) {
          console.error('❌ Database test query failed:', err.message);
        } else {
          console.log('✅ Database test query successful');
        }
      });
    }
  });
};

// Start connection
connectWithRetry();

// Handle connection errors
connection.on('error', (err) => {
  console.error('❌ Database error:', err.message);
  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    console.log('🔄 Reconnecting to database...');
    connectWithRetry();
  }
});

module.exports = connection;