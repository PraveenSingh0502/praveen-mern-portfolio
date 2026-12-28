import dns from 'node:dns';
import mongoose from 'mongoose';

const FALLBACK_DNS_SERVERS = ['8.8.8.8', '1.1.1.1'];

const shouldRetryWithPublicDns = (error) => {
  const code = error?.code || '';
  const msg = error?.message || '';
  const isSrvDnsError =
    msg.includes('querySrv') &&
    (code === 'ECONNREFUSED' ||
      code === 'ETIMEOUT' ||
      code === 'ENOTFOUND' ||
      msg.includes('ECONNREFUSED') ||
      msg.includes('ETIMEOUT') ||
      msg.includes('ENOTFOUND'));

  return isSrvDnsError;
};

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error('MONGO_URI is not defined in environment variables.');
  }

  if (process.env.DNS_SERVERS) {
    const customServers = process.env.DNS_SERVERS.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (customServers.length > 0) {
      dns.setServers(customServers);
    }
  }

  mongoose.set('strictQuery', true);

  let conn;
  try {
    conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
  } catch (error) {
    if (!shouldRetryWithPublicDns(error)) {
      throw error;
    }

    const currentServers = dns.getServers();
    console.warn(
      `MongoDB SRV DNS lookup failed using [${currentServers.join(', ')}]. Retrying with public DNS [${FALLBACK_DNS_SERVERS.join(', ')}]...`
    );
    dns.setServers(FALLBACK_DNS_SERVERS);

    conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
  }

  console.log(`MongoDB Connected: ${conn.connection.host}`);
  return conn;
};

export default connectDB;
