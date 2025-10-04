const { exec } = require('child_process');
const path = require('path');

// Path to the file on the Windows desktop (change USERNAME if needed)
const desktopPath = path.join(process.env.DPIATEK, 'Desktop', 'NEXT1_1.hep');

exec(`start "" "${desktopPath}"`, (error) => {
  if (error) {
    console.error('Failed to open the file:', error);
  } else {
    console.log('File opened successfully.');
  }
});
