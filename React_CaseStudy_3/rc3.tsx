/**
 * React Case Study
 * File: rc3.tsx
 * Topic: Type-Safe Routing with React Router & TypeScript
 * Project: Medix Patient Portal
 *
 * Learning Objectives Demonstrated:
 * - Define dynamic routes with parameters (e.g., /patients/:patientId)
 * - Use TypeScript types and generics to type route params
 * - Extract and validate params using useParams
 * - Prevent runtime errors (missing/undefined params, wrong types)
 * - Type-safe navigation with Link & useNavigate
 * - Best practices for route configuration and validation
 *
 * Case Study Context:
 * Medix is building a patient portal where each patient, doctor, and
 * appointment has a unique ID in the URL. We must display details for
 * the correct entities and prevent type errors by catching mistakes
 * at compile-time, not after deployment.
 */

import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate
} from "react-router-dom";

/* ==========================================
   STEP 1: TYPE DEFINITIONS FOR ROUTE PARAMS
   
   Best Practice: Always define TypeScript types for your route parameters
   This enables compile-time type checking and IntelliSense
========================================== */

// Type for /patients/:patientId/appointments/:appointmentId route
type AppointmentRouteParams = {
  patientId: string;      // Route params are always strings initially
  appointmentId: string;  // Convert to number after validation
};

// Type for /doctors/:doctorId/patients/:patientId route
type DoctorPatientParams = {
  doctorId: string;
  patientId: string;
};

/* ==========================================
   MOCK DATA (Simulating backend responses)
========================================== */

const mockAppointments = {
  "101": { time: "10:00 AM", doctor: "Dr. Smith", date: "2026-02-20" },
  "200": { time: "2:00 PM", doctor: "Dr. Johnson", date: "2026-02-21" },
  "123": { time: "11:30 AM", doctor: "Dr. Williams", date: "2026-02-22" }
};

const mockPatients = {
  "1": { name: "John Doe", age: 45 },
  "5": { name: "Jane Smith", age: 32 },
  "25": { name: "Robert Brown", age: 58 }
};

const mockDoctors = {
  "10": { name: "Dr. Emily Wilson", specialty: "Cardiology" },
  "15": { name: "Dr. Michael Chen", specialty: "Neurology" }
};

/* ==========================================
   STEP 2: APPOINTMENT DETAILS COMPONENT
   
   Demonstrates:
   - Extracting typed params with useParams<T>()
   - Validating param existence
   - Converting string params to numbers
   - Handling invalid/missing data
   - Displaying fetched data based on params
========================================== */

const AppointmentDetails: React.FC = () => {
  // Extract params using the generic type parameter
  // useParams returns an object with string | undefined values
  const { patientId, appointmentId } =
    useParams<Readonly<AppointmentRouteParams>>();

  // BEST PRACTICE 1: Always validate param existence
  // Params could be undefined if route doesn't match
  if (!patientId || !appointmentId) {
    return (
      <div className="error-container">
        <h2>❌ Error: Missing Route Parameters</h2>
        <p>Both patient ID and appointment ID are required.</p>
        <Link to="/">Return to Home</Link>
      </div>
    );
  }

  // BEST PRACTICE 2: Convert and validate numeric IDs
  // Route params are always strings, so convert when expecting numbers
  const numericAppointmentId = Number(appointmentId);
  const numericPatientId = Number(patientId);

  if (Number.isNaN(numericAppointmentId) || Number.isNaN(numericPatientId)) {
    return (
      <div className="error-container">
        <h2>❌ Error: Invalid ID Format</h2>
        <p>Patient ID and Appointment ID must be numeric values.</p>
        <p>Received: Patient={patientId}, Appointment={appointmentId}</p>
        <Link to="/">Return to Home</Link>
      </div>
    );
  }

  // Simulated data fetch using the validated IDs
  const appointment = mockAppointments[appointmentId as keyof typeof mockAppointments];
  const patient = mockPatients[patientId as keyof typeof mockPatients];

  if (!appointment || !patient) {
    return (
      <div className="info-container">
        <h2>⚠️ Not Found</h2>
        <p>Appointment or patient not found in the system.</p>
        <Link to="/">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="appointment-details">
      <h2>📅 Appointment Details</h2>
      <div>
        <h3>Patient Information:</h3>
        <p><strong>Patient ID:</strong> {numericPatientId}</p>
        <p><strong>Name:</strong> {patient.name}</p>
        <p><strong>Age:</strong> {patient.age}</p>
      </div>
      <hr />
      <div>
        <h3>Appointment Information:</h3>
        <p><strong>Appointment ID:</strong> {numericAppointmentId}</p>
        <p><strong>Doctor:</strong> {appointment.doctor}</p>
        <p><strong>Date:</strong> {appointment.date}</p>
        <p><strong>Time:</strong> {appointment.time}</p>
      </div>
      <div className="back-links">
        <Link to="/">← Back to Home</Link>
        <Link to={`/patients/${patientId}`}>View Patient Profile</Link>
      </div>
    </div>
  );
};

/* ==========================================
   STEP 3: DOCTOR-PATIENT DETAILS COMPONENT
   (Interactive Challenge Implementation)
   
   This addresses the challenge:
   "Define a route /doctors/:doctorId/patients/:patientId
   and validate that both IDs are present and numeric"
========================================== */

const DoctorPatientDetails: React.FC = () => {
  // Extract typed params for doctor and patient IDs
  const { doctorId, patientId } =
    useParams<Readonly<DoctorPatientParams>>();

  // Validate both parameters exist
  if (!doctorId || !patientId) {
    return (
      <div className="error-container">
        <h2>❌ Error: Missing Required Parameters</h2>
        <p>Both doctor ID and patient ID must be provided in the URL.</p>
        <Link to="/">Return to Home</Link>
      </div>
    );
  }

  // Convert and validate both IDs as numeric
  const numericDoctorId = Number(doctorId);
  const numericPatientId = Number(patientId);

  // Check if conversion resulted in valid numbers
  if (Number.isNaN(numericDoctorId) || Number.isNaN(numericPatientId)) {
    return (
      <div className="error-container">
        <h2>❌ Error: Invalid ID Format</h2>
        <p>Both doctor ID and patient ID must be numeric values.</p>
        <p>Received: Doctor={doctorId}, Patient={patientId}</p>
        <Link to="/">Return to Home</Link>
      </div>
    );
  }

  // Fetch data using validated IDs
  const doctor = mockDoctors[doctorId as keyof typeof mockDoctors];
  const patient = mockPatients[patientId as keyof typeof mockPatients];

  if (!doctor || !patient) {
    return (
      <div className="info-container">
        <h2>⚠️ Not Found</h2>
        <p>Doctor or patient not found in the system.</p>
        <Link to="/">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="consultation-details">
      <h2>🩺 Doctor-Patient Consultation</h2>
      <div>
        <h3>Doctor Information:</h3>
        <p><strong>Doctor ID:</strong> {numericDoctorId}</p>
        <p><strong>Name:</strong> {doctor.name}</p>
        <p><strong>Specialty:</strong> {doctor.specialty}</p>
      </div>
      <hr />
      <div>
        <h3>Patient Information:</h3>
        <p><strong>Patient ID:</strong> {numericPatientId}</p>
        <p><strong>Name:</strong> {patient.name}</p>
        <p><strong>Age:</strong> {patient.age}</p>
      </div>
      <div className="back-links">
        <Link to="/">← Back to Home</Link>
        <Link to={`/patients/${patientId}/appointments/101`}>Schedule Appointment</Link>
      </div>
    </div>
  );
};

/* ==========================================
   STEP 4: HOME/DASHBOARD COMPONENT
   
   Demonstrates navigation links to various routes
========================================== */

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <h1>🏥 Medix Patient Portal</h1>
      <p>
        Type-Safe Routing with React Router & TypeScript
      </p>
      
      <div>
        <h2>📋 Navigation Examples:</h2>
        
        <div>
          <h3>Patient Appointments:</h3>
          <ul>
            <li><Link to="/patients/1/appointments/101">Patient #1 - Appointment #101</Link></li>
            <li><Link to="/patients/5/appointments/200">Patient #5 - Appointment #200</Link></li>
            <li><Link to="/patients/25/appointments/123">Patient #25 - Appointment #123</Link></li>
          </ul>
        </div>

        <div>
          <h3>Doctor-Patient Consultations:</h3>
          <ul>
            <li><Link to="/doctors/10/patients/25">Dr. Wilson with Patient #25</Link></li>
            <li><Link to="/doctors/15/patients/1">Dr. Chen with Patient #1</Link></li>
          </ul>
        </div>

        <div>
          <h3>Error Handling Examples:</h3>
          <ul>
            <li><Link to="/patients/abc/appointments/101">Invalid Patient ID (non-numeric)</Link></li>
            <li><Link to="/patients/999/appointments/999">Non-existent IDs</Link></li>
          </ul>
        </div>
      </div>

      <div>
        <PatientListComponent />
        <DoctorListComponent />
        <ProgrammaticNavigationExample />
      </div>
    </div>
  );
};

/* ==========================================
   STEP 5: PATIENT LIST WITH TYPE-SAFE LINKS
   
   Demonstrates:
   - Using Link component with dynamic params
   - Type-safe prop passing
   - Building URLs with template literals
========================================== */

interface PatientRowProps {
  patientId: number;
  patientName: string;
}

const PatientRow: React.FC<PatientRowProps> = ({ patientId, patientName }) => {
  // Build type-safe URL by interpolating params
  const appointmentUrl = `/patients/${patientId}/appointments/101`;
  
  return (
    <div className="patient-row">
      <strong>{patientName}</strong> (ID: {patientId})
      <br />
      <Link to={appointmentUrl}>
        📅 View Appointment
      </Link>
    </div>
  );
};

const PatientListComponent: React.FC = () => {
  return (
    <div className="patient-list-section">
      <h3>👥 Patient List (Type-Safe Link Examples)</h3>
      <PatientRow patientId={1} patientName="John Doe" />
      <PatientRow patientId={5} patientName="Jane Smith" />
      <PatientRow patientId={25} patientName="Robert Brown" />
    </div>
  );
};

/* ==========================================
   STEP 6: DOCTOR LIST COMPONENT
   
   Demonstrates linking to multi-parameter routes
   (Interactive Challenge: linking from doctor list to doctor/patient page)
========================================== */

interface DoctorRowProps {
  doctorId: number;
  doctorName: string;
  patientId: number;
  patientName: string;
}

const DoctorRow: React.FC<DoctorRowProps> = ({ 
  doctorId, 
  doctorName, 
  patientId, 
  patientName 
}) => {
  // Building URL with multiple parameters
  const consultationUrl = `/doctors/${doctorId}/patients/${patientId}`;
  
  return (
    <div className="doctor-row">
      <strong>{doctorName}</strong> consulting with <strong>{patientName}</strong>
      <br />
      <Link to={consultationUrl}>
        🩺 View Consultation
      </Link>
    </div>
  );
};

const DoctorListComponent: React.FC = () => {
  return (
    <div className="doctor-list-section">
      <h3>👨‍⚕️ Doctor Consultations (Multi-Param Routes)</h3>
      <DoctorRow 
        doctorId={10} 
        doctorName="Dr. Emily Wilson" 
        patientId={25} 
        patientName="Robert Brown" 
      />
      <DoctorRow 
        doctorId={15} 
        doctorName="Dr. Michael Chen" 
        patientId={1} 
        patientName="John Doe" 
      />
      <DoctorRow 
        doctorId={10} 
        doctorName="Dr. Emily Wilson" 
        patientId={5} 
        patientName="Jane Smith" 
      />
    </div>
  );
};

/* ==========================================
   STEP 7: PROGRAMMATIC NAVIGATION EXAMPLE
   
   Demonstrates:
   - Using useNavigate hook for programmatic routing
   - Building URLs dynamically
   - Type-safe navigation triggered by user actions
========================================== */

const ProgrammaticNavigationExample: React.FC = () => {
  const navigate = useNavigate();

  // Example 1: Navigate to specific appointment
  const handleViewAppointment = () => {
    const patientId = 5;
    const appointmentId = 200;
    // Build URL with type-safe parameters
    navigate(`/patients/${patientId}/appointments/${appointmentId}`);
  };

  // Example 2: Navigate to doctor-patient consultation
  const handleViewConsultation = () => {
    const doctorId = 10;
    const patientId = 25;
    navigate(`/doctors/${doctorId}/patients/${patientId}`);
  };

  // Example 3: Navigate with user input
  const handleCustomNavigation = () => {
    const patientInput = prompt("Enter Patient ID:");
    const appointmentInput = prompt("Enter Appointment ID:");
    
    if (patientInput && appointmentInput) {
      // Validate before navigating
      if (!isNaN(Number(patientInput)) && !isNaN(Number(appointmentInput))) {
        navigate(`/patients/${patientInput}/appointments/${appointmentInput}`);
      } else {
        alert("Invalid input! Please enter numeric IDs.");
      }
    }
  };

  return (
    <div className="navigation-section">
      <h3>🚀 Programmatic Navigation (useNavigate)</h3>
      <p>
        Demonstrates type-safe programmatic routing using useNavigate hook
      </p>
      <div>
        <button 
          onClick={handleViewAppointment}
        >
          Go to Patient #5 Appointment #200
        </button>
        <button 
          onClick={handleViewConsultation}
        >
          Go to Dr. Wilson & Patient #25
        </button>
        <button 
          onClick={handleCustomNavigation}
        >
          Custom Navigation (Enter IDs)
        </button>
      </div>
    </div>
  );
};

/* ==========================================
   STEP 8: NOT FOUND / 404 COMPONENT
   
   Best Practice: Always include a catch-all route for unmatched URLs
========================================== */

const NotFound: React.FC = () => {
  return (
    <div className="not-found">
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">
        ← Return to Home
      </Link>
    </div>
  );
};

/* ==========================================
   STEP 9: MAIN ROUTER CONFIGURATION
   
   Demonstrates:
   - Defining dynamic routes with parameters
   - Route organization and structure
   - Home route and catch-all route
   - Rendering route-matched components
   
   Best Practices:
   - Order routes from most to least specific
   - Include a catch-all route for 404s
   - Use descriptive route paths
   - Keep route config centralized
========================================== */

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">
          🏥 Medix Portal Home
        </Link>
        <span>Type-Safe Routing Demo</span>
      </nav>

      <Routes>
        {/* Home/Dashboard Route */}
        <Route path="/" element={<Home />} />
        
        {/* Patient Appointment Route - /patients/:patientId/appointments/:appointmentId */}
        <Route
          path="/patients/:patientId/appointments/:appointmentId"
          element={<AppointmentDetails />}
        />
        
        {/* Doctor-Patient Consultation Route - /doctors/:doctorId/patients/:patientId */}
        <Route
          path="/doctors/:doctorId/patients/:patientId"
          element={<DoctorPatientDetails />}
        />
        
        {/* Catch-all route for 404 - Must be last */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Footer with helpful information */}
      <footer>
        <h3>📚 Learning Points Demonstrated:</h3>
        <ul>
          <li>Dynamic route parameters with TypeScript types</li>
          <li>Type-safe useParams&lt;T&gt;() hook usage</li>
          <li>Validation for missing/undefined params</li>
          <li>Converting and validating numeric parameters</li>
          <li>Type-safe navigation with Link and useNavigate</li>
          <li>Error handling for invalid routes</li>
          <li>Multi-parameter routes (/doctors/:id/patients/:id)</li>
          <li>Best practices for route configuration</li>
        </ul>
      </footer>
    </BrowserRouter>
  );
};

export default AppRouter;
