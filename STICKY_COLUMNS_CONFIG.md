# Sticky Columns Configuration Guide

## Overview
The DataTable component now supports configurable sticky columns. You can enable or disable sticky first and last columns on a per-page basis.

## How It Works

### ✅ **ViewBatchDetailsPage** - Sticky Columns ENABLED
```javascript
<DataTable
  // ... other props
  enableStickyColumns={true}  // ✅ First and last columns are sticky
  // ... other props
/>
```

**Result:**
- ✅ First column (checkbox/select) stays fixed on the left
- ✅ Last column (actions) stays fixed on the right
- ✅ All other columns scroll horizontally
- ✅ Perfect for tables with many columns

### ❌ **UserManagementPage** - Sticky Columns DISABLED
```javascript
<DataTable
  // ... other props
  enableStickyColumns={false}  // ❌ No sticky columns
  // ... other props
/>
```

**Result:**
- ❌ All columns scroll together horizontally
- ❌ No fixed columns
- ✅ Better for tables with fewer columns
- ✅ Simpler scrolling behavior

## Implementation Details

### 1. DataTable Component Changes
- Added `enableStickyColumns` prop (default: `false`)
- Conditional sticky positioning in header and body cells
- Maintains backward compatibility

### 2. Usage Examples

#### For Pages with Many Columns (Enable Sticky):
```javascript
// ViewBatchDetailsPage.jsx
<DataTable
  data={records}
  columns={columns}
  enableStickyColumns={true}  // Enable for complex tables
  // ... other props
/>
```

#### For Pages with Fewer Columns (Disable Sticky):
```javascript
// UserManagementPage.jsx
<DataTable
  data={users}
  columns={userColumns}
  enableStickyColumns={false}  // Disable for simple tables
  // ... other props
/>
```

## CSS Requirements

Make sure your CSS includes these classes for sticky positioning:

```css
.sticky { position: sticky; }
.left-0 { left: 0; }
.right-0 { right: 0; }
.z-10 { z-index: 10; }
.z-20 { z-index: 20; }
```

## Best Practices

### ✅ **Enable Sticky Columns When:**
- Table has 6+ columns
- Users need to see actions/checkboxes while scrolling
- Table data is complex (like batch details)
- Horizontal scrolling is frequent

### ❌ **Disable Sticky Columns When:**
- Table has 5 or fewer columns
- Simple data display
- Actions are not critical during scrolling
- You want simpler scrolling behavior

## Migration Guide

### Existing Pages
If you have existing pages using DataTable:

1. **For ViewBatchDetailsPage**: Already updated with `enableStickyColumns={true}`
2. **For other pages**: Add `enableStickyColumns={false}` to maintain current behavior

### New Pages
When creating new pages:

1. **Complex tables**: Use `enableStickyColumns={true}`
2. **Simple tables**: Use `enableStickyColumns={false}` (or omit, as it's the default)

## Example: Adding to Existing Page

```javascript
// Before
<DataTable
  data={data}
  columns={columns}
  // ... other props
/>

// After (with sticky columns)
<DataTable
  data={data}
  columns={columns}
  enableStickyColumns={true}  // Add this line
  // ... other props
/>
```

## Troubleshooting

### Sticky Columns Not Working?
1. Check if `enableStickyColumns={true}` is set
2. Verify CSS classes are loaded
3. Ensure table container has proper overflow settings

### Page Scroll Issues?
1. Make sure parent containers have proper height constraints
2. Check for conflicting CSS overflow properties
3. Verify z-index values don't conflict

## Summary

- **ViewBatchDetailsPage**: ✅ Sticky columns enabled
- **UserManagementPage**: ❌ Sticky columns disabled
- **Other pages**: Configure based on column count and complexity
- **Default behavior**: No sticky columns (backward compatible) 