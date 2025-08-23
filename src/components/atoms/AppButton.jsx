import Button from '@mui/material/Button'

export default function AppButton({ children, variant='contained', size='medium', ...rest }) {
  return <Button variant={variant} size={size} {...rest}>{children}</Button>
}
