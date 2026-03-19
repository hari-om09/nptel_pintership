# React Case Study 3: Type-Safe Route Parameters with React Router & TypeScript

## 🏥 Medix Patient Portal

A comprehensive demonstration of type-safe routing in React using React Router and TypeScript.

## 📋 Problem Statement

Medix is building a patient portal where:
- Each patient, doctor, and appointment has a unique ID in the URL
- The dashboard must display details for the correct entities
- Type errors must be caught at compile-time, not after deployment
- The codebase must remain maintainable as routes grow complex

**Challenge:** How do you define, use, and enforce type-safe dynamic route parameters in React Router?

## 🎯 Learning Objectives

This case study demonstrates:

1. ✅ **Defining dynamic routes** with parameters (e.g., `/patients/:patientId`)
2. ✅ **TypeScript types and generics** for route params
3. ✅ **Extracting and validating params** using `useParams`
4. ✅ **Preventing runtime errors** (missing/undefined params, wrong types)
5. ✅ **Type-safe navigation** with Link & useNavigate
6. ✅ **Best practices** for route configuration

## 🏗️ Project Structure

```
Case Study 3/
├── rc3.tsx           # Main application with all components
├── package.json      # Dependencies
├── tsconfig.json     # TypeScript configuration
└── README.md         # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server (if using Vite)
npm run dev
```

## 📚 Key Concepts Demonstrated

### 1. Type Definitions for Route Params

```typescript
type AppointmentRouteParams = {
  patientId: string;      // Route params are always strings
  appointmentId: string;
};
```

### 2. Extracting Typed Parameters

```typescript
const { patientId, appointmentId } = useParams<Readonly<AppointmentRouteParams>>();
```

### 3. Validation Best Practices

```typescript
// Check existence
if (!patientId || !appointmentId) {
  return <div>Missing parameters</div>;
}

// Convert and validate numeric values
const numericId = Number(patientId);
if (Number.isNaN(numericId)) {
  return <div>Invalid ID format</div>;
}
```

### 4. Type-Safe Navigation

```typescript
// Using Link component
<Link to={`/patients/${patientId}/appointments/${appointmentId}`}>
  View Appointment
</Link>

// Using useNavigate hook
const navigate = useNavigate();
navigate(`/patients/${patientId}/appointments/${appointmentId}`);
```

## 🛣️ Routes Implemented

| Route | Parameters | Description |
|-------|-----------|-------------|
| `/` | - | Home/Dashboard |
| `/patients/:patientId/appointments/:appointmentId` | patientId, appointmentId | View appointment details |
| `/doctors/:doctorId/patients/:patientId` | doctorId, patientId | View doctor-patient consultation |
| `*` | - | 404 Not Found |

## 🎨 Components Overview

### 1. **AppointmentDetails**
- Extracts and validates patient and appointment IDs
- Displays appointment information with error handling
- Demonstrates numeric validation

### 2. **DoctorPatientDetails**
- Implements the interactive challenge
- Validates multiple route parameters
- Shows doctor-patient consultation details

### 3. **Home**
- Central navigation dashboard
- Lists all available routes
- Demonstrates Link component usage

### 4. **PatientListComponent**
- Shows type-safe Link navigation
- Demonstrates building URLs with template literals

### 5. **DoctorListComponent**
- Multi-parameter route navigation
- Links to doctor-patient consultation pages

### 6. **ProgrammaticNavigationExample**
- Uses useNavigate hook
- Shows programmatic routing
- Includes user input validation

### 7. **NotFound**
- 404 error handling
- Catch-all route implementation

## ⚠️ Common Pitfalls & Solutions

| Pitfall | Solution |
|---------|----------|
| Not typing params | Always use `useParams<YourParams>()` |
| Expecting query params in useParams | Use `useSearchParams` for query strings |
| Forgetting to validate types | Convert and check (e.g., `Number()`, `isNaN()`) |
| Using params before validation | Handle undefined cases first |
| Hardcoding route strings | Use template literals for type safety |

## 🧪 Testing the Implementation

### Valid Routes to Test:
- `/patients/1/appointments/101` - Valid appointment
- `/patients/5/appointments/200` - Valid appointment
- `/doctors/10/patients/25` - Valid consultation

### Error Handling Tests:
- `/patients/abc/appointments/101` - Invalid (non-numeric patient ID)
- `/patients/999/appointments/999` - Not found (IDs don't exist)
- `/invalid/route` - 404 Not Found

## 📖 Additional Resources

- [React Router Documentation](https://reactrouter.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Router TypeScript Guide](https://reactrouter.com/docs/en/v6/getting-started/typescript)

## ✨ Best Practices Implemented

1. ✅ All route parameters are typed
2. ✅ Comprehensive validation for missing/invalid params
3. ✅ Numeric conversion with error handling
4. ✅ Type-safe navigation throughout
5. ✅ Centralized route configuration
6. ✅ 404 catch-all route
7. ✅ Clear error messages for users
8. ✅ Inline documentation and comments

## 🎓 Next Steps

To extend this case study:
1. Add query parameters with `useSearchParams`
2. Implement route guards/authentication
3. Add loading states for async data
4. Integrate with a real backend API
5. Explore advanced type-safe routing libraries
6. Add unit tests for route validation

## 📝 License

This is an educational case study for NPTEL React course.

---

**Author:** NPTEL React Course  
**Date:** February 2026  
**Topic:** Type-Safe Routing with React Router & TypeScript
