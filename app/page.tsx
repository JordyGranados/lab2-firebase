import EmployeeCRUD from "@/components/EmployeeCRUD";

export const metadata = {
  title: 'Employee CRUD | Firebase',
  description: 'A modern employee directory connected to Firebase Firestore',
}

export default function Home() {
  return (
    <main className="container">
      <h1 className="header-title">Employee Portal</h1>
      <p className="header-subtitle">Manage your company's directory in real-time</p>
      
      <EmployeeCRUD />
    </main>
  );
}
