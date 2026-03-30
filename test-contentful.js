const contentful = require('contentful');

const client = contentful.createClient({
  space: '3ihjpg309fw1',
  accessToken: 'SjlRC_-0lPgWvm4_jedSHsqAqb81n_D5Jo1ZRGZ1EnM',
});

async function testConnection() {
  try {
    const space = await client.getSpace();
    console.log('✅ Connection Successful!');
    console.log('Space Name:', space.name);
    
    // Test fetching some entries
    const entries = await client.getEntries();
    console.log(`✅ Successfully fetched ${entries.total} entries.`);
    if (entries.items.length > 0) {
      const aboutItem = entries.items.find(i => i.sys.contentType.sys.id === 'about');
      if (aboutItem) {
        console.log('--- Full About Item ---');
        console.log(JSON.stringify(aboutItem, null, 2));
      }
    }
  } catch (error) {
    console.error('❌ Connection Failed!');
    console.error('Error Details:', error.message);
    if (error.sys && error.sys.id) {
        console.error('System ID:', error.sys.id);
    }
    process.exit(1);
  }
}

testConnection();
