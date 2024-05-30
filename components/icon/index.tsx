'use client';
// import modules
import React from 'react';

// import MUI components
import Chip from '@mui/material/Chip';

// import MUI icons
import Cancel from '@mui/icons-material/Cancel';

// define icon status props
interface IconStatusProps {
  label: string;
  background: string;
  color: string;
  delete?: boolean;
  onDelete?: (value: string | number) => void;
}

// define icon status component
const IconStatusComponent: React.FC<IconStatusProps> = (props: IconStatusProps) => {
  return (
    <Chip
      label={props.label}
      size="small"
      deleteIcon={
        props.delete ? (
          <Cancel
            onMouseDown={event => event.stopPropagation()}
            sx={{
              '&.MuiSvgIcon-root': {
                color: '#01C3FF',
                ':hover': {
                  color: '#01C3FF'
                }
              }
            }}
          />
        ) : undefined
      }
      onDelete={props.onDelete || undefined}
      sx={{
        background: props.background,
        borderRadius: '5px',
        fontSize: '10px',
        fontWeight: 600,
        color: props.color
      }}
    />
  );
};

// export icon status component
export default IconStatusComponent;
