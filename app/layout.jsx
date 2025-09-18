import './globals.css';
import './page.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="page-body">
        {children}
      </body>
    </html>
  )
};
