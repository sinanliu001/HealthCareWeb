/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https', // or 'http'
                hostname: 'fedskillstest.ct.digital', // Replace with your image's domain
                // port: '', // Optional: Specify if a custom port is used
                // pathname: '/path/to/images/**', // Optional: Restrict to specific paths
            },
            // Add more patterns for other domains if needed
        ],
    },
};

export default nextConfig;
