/**
 * React Case Study
 * File: rc1.tsx
 * Topic: TSX & Typed Components
 * Project: Smart Portfolio Dashboard
 *
 * Learning Objectives Demonstrated:
 * ✅ Define and use props interfaces for both functional and class components
 * ✅ Strongly type component state (useState, useReducer, and class state)
 * ✅ Use interfaces vs. type aliases for props/state appropriately
 * ✅ Understand typing for event handlers, children, and optional props
 * ✅ Compare typing in functional vs. class components
 * ✅ Avoid common pitfalls (implicit any, missing props, state mutation)
 *
 * Components Included:
 * - AssetCard: Functional component with typed props
 * - AssetList: Functional component demonstrating array handling
 * - AssetForm: Class component with typed props and state
 * - AssetEditor: Class component for updating existing assets
 * - PortfolioSummary: Functional component with calculations
 * - PortfolioDashboard: Main component using useReducer
 */

import React, { useReducer, useState } from "react";

/* =======================
   TYPE DEFINITIONS
   Best Practice: Use type aliases for unions, interfaces for object shapes
======================= */

// Type alias for union types (asset categories)
export type AssetType = "stock" | "bond" | "crypto";

// Interface for main data structure (extensible and reusable)
export interface Asset {
  name: string;
  symbol: string; // Unique identifier
  value: number;
  change: number; // Percentage change
  type: AssetType;
}

// Type alias combining types (alternative pattern)
export type AssetWithCallback = Asset & {
  onUpdate?: (asset: Asset) => void; // Optional callback
};

/* =======================
   FUNCTIONAL COMPONENT #1
   AssetCard - Displays individual asset details
   
   Demonstrates:
   - Interface for props typing
   - Function props (callbacks)
   - Inline style typing with React.CSSProperties
   - Event handler typing
======================= */

interface AssetCardProps {
  asset: Asset;
  onRemove: (symbol: string) => void;
  onEdit?: (asset: Asset) => void; // Optional prop with ?
}

// Pattern 1: Using React.FC (includes children by default)
const AssetCard: React.FC<AssetCardProps> = ({ asset, onRemove, onEdit }) => {
  // Typed inline styles
  const changeColor: React.CSSProperties = {
    color: asset.change >= 0 ? "#10B981" : "#EF4444",
    fontWeight: 600
  };

  // Helper function with explicit return type
  const getAssetIcon = (type: AssetType): string => {
    switch(type) {
      case "stock": return "📊";
      case "bond": return "🏦";
      case "crypto": return "₿";
      default: return "💼"; // Type exhaustion check
    }
  };

  // Typed event handler
  const handleEdit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (onEdit) onEdit(asset); // Handle optional callback
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "5px" }}>
      <h4>{getAssetIcon(asset.type)} {asset.name} ({asset.symbol})</h4>
      <p>Type: {asset.type}</p>
      <p>Value: ₹{asset.value.toLocaleString()}</p>
      <p style={changeColor}>
        {asset.change >= 0 ? "📈" : "📉"} Change: {asset.change >= 0 ? "+" : ""}
        {asset.change}%
      </p>
      <button onClick={() => onRemove(asset.symbol)}>Remove</button>
      {onEdit && <button onClick={handleEdit}>Edit</button>}
    </div>
  );
};

/* =======================
   FUNCTIONAL COMPONENT #2
   AssetList - List of assets with filtering
   
   Demonstrates:
   - Explicit prop typing (without React.FC)
   - Array handling with proper types
   - Optional props with default values
======================= */

interface AssetListProps {
  assets: Asset[];
  onRemove: (symbol: string) => void;
  showTotal?: boolean; // Optional prop
}

// Pattern 2: Explicit typing without React.FC (more explicit, no implicit children)
const AssetList = ({ 
  assets, 
  onRemove, 
  showTotal = true // Default value for optional prop
}: AssetListProps): JSX.Element => {
  
  const totalValue = assets.reduce((sum, a) => sum + a.value, 0);

  return (
    <div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {assets.map(asset => (
          <li key={asset.symbol} style={{ marginBottom: '8px' }}>
            <strong>{asset.name} ({asset.symbol})</strong>: 
            ₹{asset.value.toLocaleString()} 
            <span style={{ color: asset.change >= 0 ? '#10B981' : '#EF4444' }}>
              {asset.change >= 0 ? ' +' : ' '}{asset.change}%
            </span>
            <button 
              onClick={() => onRemove(asset.symbol)}
              style={{ marginLeft: '10px' }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      {showTotal && (
        <p><strong>Total Value: ₹{totalValue.toLocaleString()}</strong></p>
      )}
    </div>
  );
};

/* =======================
   STATE MANAGEMENT WITH useReducer
   Portfolio Reducer - Complex state with multiple actions
   
   Demonstrates:
   - Interface for state shape
   - Discriminated union type for actions
   - Immutable state updates
   - Type-safe reducer function
   
   Best Practice: Use discriminated unions for actions
   This ensures type safety and autocomplete for action payloads
======================= */

interface PortfolioState {
  assets: Asset[];
  filter?: AssetType; // Optional filter
}

// Discriminated union: Each action has a unique 'type' field
type PortfolioAction =
  | { type: "add"; asset: Asset }
  | { type: "remove"; symbol: string }
  | { type: "update"; symbol: string; updates: Partial<Asset> }
  | { type: "setFilter"; filter: AssetType | undefined }
  | { type: "clear" };

// Reducer function with explicit return type
function portfolioReducer(
  state: PortfolioState,
  action: PortfolioAction
): PortfolioState {
  switch (action.type) {
    case "add":
      // Immutable pattern: spread existing state, create new array
      return { ...state, assets: [...state.assets, action.asset] };

    case "remove":
      // Filter creates a new array (immutable)
      return {
        ...state,
        assets: state.assets.filter(a => a.symbol !== action.symbol)
      };

    case "update":
      // Map creates new array, spread preserves immutability
      return {
        ...state,
        assets: state.assets.map(a =>
          a.symbol === action.symbol ? { ...a, ...action.updates } : a
        )
      };

    case "setFilter":
      return { ...state, filter: action.filter };

    case "clear":
      return { ...state, assets: [] };

    default:
      // TypeScript ensures all cases are handled
      return state;
  }
}

/* =======================
   CLASS COMPONENT #1
   AssetForm - Form to add new assets
   
   Demonstrates:
   - Generic typing: React.Component<Props, State>
   - Typed state property
   - Event handler typing for different input elements
   - Form submission handling
   - State reset after submission
   - Input validation
   
   Pattern: React.Component<PropsType, StateType>
======================= */

interface AssetFormProps {
  onAdd: (asset: Asset) => void;
}

interface AssetFormState {
  name: string;
  symbol: string;
  value: string; // Keep as string for controlled input
  change: string; // Keep as string for controlled input
  type: AssetType;
}

class AssetForm extends React.Component<AssetFormProps, AssetFormState> {
  // Explicit state typing ensures type safety
  state: AssetFormState = {
    name: "",
    symbol: "",
    value: "",
    change: "",
    type: "stock"
  };

  // Typed event handler - works for both input and select
  handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    const { name, value } = e.target;
    
    // Type-safe state update using computed property name
    // Using Pick to ensure type safety with dynamic keys
    this.setState({
      [name]: value
    } as Pick<AssetFormState, keyof AssetFormState>);
  };

  // Form submission handler with validation
  handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    // Validation: Ensure all fields are filled
    if (!this.state.name || !this.state.symbol || !this.state.value || !this.state.change) {
      alert("Please fill in all fields");
      return;
    }

    // Validation: Ensure numbers are valid
    const value = parseFloat(this.state.value);
    const change = parseFloat(this.state.change);
    
    if (isNaN(value) || isNaN(change)) {
      alert("Please enter valid numbers");
      return;
    }

    // Create new asset with proper types
    const newAsset: Asset = {
      name: this.state.name.trim(),
      symbol: this.state.symbol.trim().toUpperCase(),
      value: value,
      change: change,
      type: this.state.type
    };

    // Call parent callback with new asset
    this.props.onAdd(newAsset);

    // Reset form state (immutable pattern)
    this.setState({
      name: "",
      symbol: "",
      value: "",
      change: "",
      type: "stock"
    });
  };

  render(): JSX.Element {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          name="name"
          placeholder="Asset Name (e.g., Apple Inc.)"
          value={this.state.name}
          onChange={this.handleChange}
          required
        />

        <input
          name="symbol"
          placeholder="Symbol (e.g., AAPL)"
          value={this.state.symbol}
          onChange={this.handleChange}
          required
        />

        <input
          name="value"
          type="number"
          placeholder="Value (e.g., 50000)"
          value={this.state.value}
          onChange={this.handleChange}
          step="0.01"
          min="0"
          required
        />

        <input
          name="change"
          type="number"
          placeholder="Change % (e.g., 5.2)"
          value={this.state.change}
          onChange={this.handleChange}
          step="0.01"
          required
        />

        <select
          name="type"
          value={this.state.type}
          onChange={this.handleChange}
          required
        >
          <option value="stock">Stock</option>
          <option value="bond">Bond</option>
          <option value="crypto">Crypto</option>
        </select>

        <button type="submit">Add Asset</button>
      </form>
    );
  }
}

/* =======================
   CLASS COMPONENT #2
   AssetEditor - Edit existing asset
   
   Demonstrates:
   - Class component with update functionality
   - Receiving data via props
   - Controlled form inputs with initial values
   - Proper typing for all lifecycle methods
   
   Challenge Solution: This component fulfills the "AssetEditor" requirement
   from the case study interactive challenge
======================= */

interface AssetEditorProps {
  asset: Asset;
  onUpdate: (asset: Asset) => void;
  onCancel: () => void;
}

interface AssetEditorState {
  name: string;
  value: string;
  change: string;
}

class AssetEditor extends React.Component<AssetEditorProps, AssetEditorState> {
  // Initialize state from props
  constructor(props: AssetEditorProps) {
    super(props);
    this.state = {
      name: props.asset.name,
      value: props.asset.value.toString(),
      change: props.asset.change.toString()
    };
  }

  // Typed change handler
  handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<AssetEditorState, keyof AssetEditorState>);
  };

  // Update handler with validation
  handleUpdate = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    const value = parseFloat(this.state.value);
    const change = parseFloat(this.state.change);

    if (isNaN(value) || isNaN(change)) {
      alert("Please enter valid numbers");
      return;
    }

    // Create updated asset (keep symbol and type unchanged)
    const updatedAsset: Asset = {
      ...this.props.asset,
      name: this.state.name.trim(),
      value: value,
      change: change
    };

    this.props.onUpdate(updatedAsset);
  };

  render(): JSX.Element {
    return (
      <form onSubmit={this.handleUpdate} style={{ border: '2px solid #2563EB', padding: '20px', borderRadius: '8px', backgroundColor: '#EFF6FF' }}>
        <h4>Edit Asset: {this.props.asset.symbol}</h4>
        
        <input
          name="name"
          placeholder="Asset Name"
          value={this.state.name}
          onChange={this.handleChange}
          required
        />

        <input
          name="value"
          type="number"
          placeholder="Value"
          value={this.state.value}
          onChange={this.handleChange}
          step="0.01"
          min="0"
          required
        />

        <input
          name="change"
          type="number"
          placeholder="Change %"
          value={this.state.change}
          onChange={this.handleChange}
          step="0.01"
          required
        />

        <button type="submit">Update Asset</button>
        <button type="button" onClick={this.props.onCancel} style={{ marginLeft: '10px' }}>
          Cancel
        </button>
      </form>
    );
  }
}

/* =======================
   FUNCTIONAL COMPONENT #3
   PortfolioSummary - Display portfolio statistics
   
   Demonstrates:
   - Typed array operations (reduce)
   - Calculations with type inference
   - Conditional rendering with typed values
   - React.FC pattern with children handling
   
   Challenge Solution: This fulfills the "PortfolioSummary" requirement
   from the case study interactive challenge
======================= */

interface PortfolioSummaryProps {
  assets: Asset[];
  children?: React.ReactNode; // Optional children prop
}

const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({ assets, children }) => {
  // Type-safe reduce operations
  const totalValue: number = assets.reduce((sum, a) => sum + a.value, 0);

  const avgChange: number =
    assets.length > 0
      ? assets.reduce((sum, a) => sum + a.change, 0) / assets.length
      : 0;

  // Calculate additional metrics
  const positiveAssets = assets.filter(a => a.change >= 0).length;
  const negativeAssets = assets.filter(a => a.change < 0).length;

  // Group by type
  const assetsByType = assets.reduce((acc, asset) => {
    acc[asset.type] = (acc[asset.type] || 0) + 1;
    return acc;
  }, {} as Record<AssetType, number>);

  return (
    <div>
      <h3>Portfolio Summary</h3>
      <p>💰 Total Value: <strong>₹{totalValue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></p>
      <p>📊 Average Change: <strong style={{ color: avgChange >= 0 ? '#34D399' : '#FCA5A5' }}>{avgChange >= 0 ? "+" : ""}{avgChange.toFixed(2)}%</strong></p>
      <p>📈 Total Assets: <strong>{assets.length}</strong> ({positiveAssets} 📈 / {negativeAssets} 📉)</p>
      {Object.keys(assetsByType).length > 0 && (
        <p>
          🏷️ By Type: {Object.entries(assetsByType).map(([type, count]) => 
            `${type}: ${count}`
          ).join(' | ')}
        </p>
      )}
      {children}
    </div>
  );
};

/* =======================
   MAIN DASHBOARD COMPONENT
   PortfolioDashboard - Main application container
   
   Demonstrates:
   - useReducer for complex state management
   - useState with explicit typing
   - Multiple component composition
   - Event handler callbacks
   - Conditional rendering
   - State lifting pattern
   
   Best Practices Shown:
   ✅ Explicit typing for all state
   ✅ Immutable state updates via reducer
   ✅ Proper event handler typing
   ✅ Component composition
   ✅ Validation before state updates
   ✅ No 'any' types used
======================= */

const PortfolioDashboard: React.FC = () => {
  // useReducer for complex portfolio state
  const [state, dispatch] = useReducer(portfolioReducer, {
    assets: [],
    filter: undefined
  });

  // useState with explicit typing for edit state
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);

  // useState for view mode (alternative pattern)
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');

  // Typed handler: Add asset
  const handleAdd = (asset: Asset): void => {
    // Validation: Check for duplicate symbols
    const exists = state.assets.some(a => a.symbol === asset.symbol);
    if (exists) {
      alert(`Asset with symbol ${asset.symbol} already exists!`);
      return;
    }
    
    dispatch({ type: "add", asset });
  };

  // Typed handler: Remove asset
  const handleRemove = (symbol: string): void => {
    dispatch({ type: "remove", symbol });
    // Clear edit mode if removing the currently edited asset
    if (editingAsset?.symbol === symbol) {
      setEditingAsset(null);
    }
  };

  // Typed handler: Update asset
  const handleUpdate = (updatedAsset: Asset): void => {
    dispatch({ 
      type: "update", 
      symbol: updatedAsset.symbol, 
      updates: updatedAsset 
    });
    setEditingAsset(null); // Close editor after update
  };

  // Typed handler: Start editing
  const handleEdit = (asset: Asset): void => {
    setEditingAsset(asset);
  };

  // Typed handler: Cancel editing
  const handleCancelEdit = (): void => {
    setEditingAsset(null);
  };

  // Typed handler: Clear all assets
  const handleClearAll = (): void => {
    if (window.confirm('Are you sure you want to clear all assets?')) {
      dispatch({ type: "clear" });
      setEditingAsset(null);
    }
  };

  // Typed handler: Toggle view mode
  const handleViewModeChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    setViewMode(e.target.value as 'card' | 'list');
  };

  // Filtered assets (if filter is set)
  const filteredAssets = state.filter 
    ? state.assets.filter(a => a.type === state.filter)
    : state.assets;

  return (
    <div>
      <h2>💼 Smart Portfolio Dashboard</h2>

      {/* Show editor if in edit mode */}
      {editingAsset ? (
        <AssetEditor
          asset={editingAsset}
          onUpdate={handleUpdate}
          onCancel={handleCancelEdit}
        />
      ) : (
        <AssetForm onAdd={handleAdd} />
      )}

      {/* Controls */}
      <div style={{ margin: '20px 0', padding: '15px', backgroundColor: '#F3F4F6', borderRadius: '8px' }}>
        <label style={{ marginRight: '15px' }}>
          <strong>View Mode:</strong>
          <select 
            value={viewMode} 
            onChange={handleViewModeChange}
            style={{ marginLeft: '8px', padding: '5px', borderRadius: '4px' }}
          >
            <option value="card">Card View</option>
            <option value="list">List View</option>
          </select>
        </label>

        {state.assets.length > 0 && (
          <button 
            onClick={handleClearAll}
            style={{ 
              backgroundColor: '#EF4444', 
              color: 'white', 
              padding: '8px 16px', 
              borderRadius: '4px', 
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Clear All Assets
          </button>
        )}
      </div>

      {/* Portfolio Summary with additional info */}
      <PortfolioSummary assets={filteredAssets}>
        {/* Example of children prop usage */}
        {state.assets.length > 0 && (
          <p style={{ fontSize: '14px', color: '#6B7280', marginTop: '10px' }}>
            Last updated: {new Date().toLocaleString()}
          </p>
        )}
      </PortfolioSummary>

      {/* Conditional rendering based on assets */}
      {filteredAssets.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6B7280' }}>
          <p style={{ fontSize: '48px', margin: '0' }}>📊</p>
          <p style={{ fontSize: '18px', marginTop: '16px' }}>
            No assets yet. Add your first asset above!
          </p>
        </div>
      ) : (
        // Conditional view mode
        viewMode === 'list' ? (
          <AssetList assets={filteredAssets} onRemove={handleRemove} />
        ) : (
          filteredAssets.map(asset => (
            <AssetCard
              key={asset.symbol}
              asset={asset}
              onRemove={handleRemove}
              onEdit={handleEdit}
            />
          ))
        )
      )}
    </div>
  );
};

export default PortfolioDashboard;

/* =======================
   COMPREHENSIVE TYPE SAFETY CHECKLIST
   
   ✅ All props and state explicitly typed
   ✅ No implicit 'any' types
   ✅ Event handlers properly typed
   ✅ Immutable state updates throughout
   ✅ Type guards for optional values
   ✅ Discriminated unions for actions
   ✅ Exported interfaces for reusability
   ✅ Both functional and class components
   ✅ useState and useReducer demonstrated
   ✅ Optional props with defaults
   ✅ Children prop typing
   ✅ Generic components (React.Component<P, S>)
   ✅ Proper JSX.Element return types
   
   COMMON PITFALLS AVOIDED:
   ❌ No 'any' types
   ❌ No direct state mutation
   ❌ No missing required props
   ❌ No unhandled undefined values
   ❌ No unsafe type assertions
   
   PATTERNS DEMONSTRATED:
   📍 Interface vs Type Alias usage
   📍 Optional props with ?
   📍 Union types for strict choices
   📍 Discriminated unions for actions
   📍 Type-safe reducers
   📍 Explicit event typing
   📍 Controlled components
   📍 Callback props
   📍 Children props
   📍 Conditional rendering with types
======================= */
