import { Box, Typography } from '@mui/material'
import AppTextField from '../components/atoms/AppTextField.jsx'
import AppButton from '../components/atoms/AppButton.jsx'
import { toast } from 'react-toastify'

export default function Contact() {
  const submit = (e) => { e.preventDefault(); toast.success('Message sent!') }
  return (
    <Box className="container" sx={{ py: 3, maxWidth: 800 }}>
      <Typography variant="h1">Contact Us</Typography>
      <form onSubmit={submit}>
        <AppTextField label="Name" required />
        <AppTextField label="Email" type="email" required />
        <AppTextField label="Message" required multiline rows={4} />
        <AppButton type="submit">Send</AppButton>
      </form>
    </Box>
  )
}
