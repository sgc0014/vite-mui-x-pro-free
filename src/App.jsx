import * as React from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { LocalizationProvider } from './x-date-pickers-pro/src';
import { AdapterDateFns } from './x-date-pickers-pro/src/AdapterDateFns';
import { DateRangePicker } from './x-date-pickers-pro/src';
import ProTip from './ProTip';
import Copyright from './Copyright';

export default function App() {
  const [value, setValue] = React.useState([null, null]);

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Container maxWidth="sm">
        <Box sx={{ my: 4 }}>
          <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
            Material UI Vite.js example
          </Typography>
          <Box sx={{ mb: 2 }}>
            <DateRangePicker
              value={value}
              onChange={(newValue) => setValue(newValue)}
              slotProps={{
                textField: { variant: 'outlined' },
              }}
            />
          </Box>
          <ProTip />
          <Copyright />
        </Box>
      </Container>
    </LocalizationProvider>
  );
}
