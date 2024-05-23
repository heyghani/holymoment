// import modules
import React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import { Circle } from '@mui/icons-material';

const GuideList = () => {
  return (
    <List sx={{ color: 'white' }}>
      <ListItem sx={{ alignItems: 'start', p: 0, mb: 2 }}>
        <Circle
          sx={{
            height: '5px',
            width: '5px',
            backgroundColor: '#000',
            borderRadius: '50%',
            margin: '0.5rem'
          }}
        />
        <p style={{ fontSize: '16px' }}>
          <span>Ensure the lighting conditions are optimal.</span> Natural, diffused light is ideal for capturing clear
          facial features without harsh shadows.
        </p>
      </ListItem>
      <ListItem sx={{ alignItems: 'start', p: 0, mb: 2 }}>
        <Circle
          sx={{
            height: '5px',
            width: '5px',
            backgroundColor: '#000',
            borderRadius: '50%',
            margin: '0.5rem'
          }}
        />
        <p style={{ fontSize: '16px' }}>
          <span>Place your face in the center of the frame to ensure it is properly captured by the camera.</span> This
          helps the system accurately recognize and analyze your facial features.
        </p>
      </ListItem>
      <ListItem sx={{ alignItems: 'start', p: 0, mb: 2 }}>
        <Circle
          sx={{
            height: '5px',
            width: '5px',
            backgroundColor: '#000',
            borderRadius: '50%',
            margin: '0.5rem'
          }}
        />
        <p style={{ fontSize: '16px' }}>
          <span>
            Remove any accessories or items that may obstruct your face, such as hats, sunglasses, or scarves.
          </span>{' '}
          A clear view of your facial features is essential.
        </p>
      </ListItem>
      <ListItem sx={{ alignItems: 'start', p: 0, mb: 2 }}>
        <Circle
          sx={{
            height: '5px',
            width: '5px',
            backgroundColor: '#000',
            borderRadius: '50%',
            margin: '0.5rem'
          }}
        />
        <p style={{ fontSize: '16px' }}>
          <span>Keep your facial expression neutral while capturing the photo.</span> Avoid smiling, frowning, or making
          exaggerated expressions, as this can affect the accuracy of the facial recognition process.
        </p>{' '}
      </ListItem>
      <ListItem sx={{ alignItems: 'start', p: 0, mb: 2 }}>
        <Circle
          sx={{
            height: '5px',
            width: '5px',
            backgroundColor: '#000',
            borderRadius: '50%',
            margin: '0.5rem'
          }}
        />
        <p style={{ fontSize: '16px' }}>
          <span>Keep your device steady while capturing the photo to avoid blurriness or distortion.</span> If possible,
          use a tripod or rest your device on a stable surface to minimize movement.
        </p>
      </ListItem>
    </List>
  );
};

export default GuideList;
