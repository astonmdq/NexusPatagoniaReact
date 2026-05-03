// src/styles/sharedStyles.ts
import { theme } from './theme';

export const sharedStyles = {
  container: {
    fontFamily: theme.fontFamily,
    backgroundColor: theme.colors.background,
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    padding: '20px'
  } as React.CSSProperties,

  card: {
    backgroundColor: theme.colors.white,
    padding: '30px',
    borderRadius: theme.borderRadius,
    boxShadow: theme.boxShadow,
    maxWidth: '700px',
    width: '100%',
    margin: '0 auto'
  } as React.CSSProperties,

  primaryButton: {
    backgroundColor: theme.colors.primary,
    color: theme.colors.white,
    border: 'none',
    padding: '12px 24px',
    borderRadius: '6px',
    fontWeight: 600,
    cursor: 'pointer',
    width: '100%',
    transition: 'background 0.2s ease',
    fontSize: '16px'
  } as React.CSSProperties,

  inputLabel: {
    display: 'block',
    marginBottom: '8px',
    color: theme.colors.textLight,
    fontWeight: 500,
    fontSize: '14px'
  } as React.CSSProperties
};