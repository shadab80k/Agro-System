import React, { useEffect, useState } from 'react';
import { Text, TextStyle } from 'react-native';

interface AnimatedCounterProps {
  targetValue: number;
  duration?: number;
  style?: TextStyle | TextStyle[];
  prefix?: string;
  suffix?: string;
}

export default function AnimatedCounter({ 
  targetValue, 
  duration = 1000, 
  style, 
  prefix = '', 
  suffix = '' 
}: AnimatedCounterProps) {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // ease-out quintic
      const easeOut = 1 - Math.pow(1 - progress, 5);
      
      setCurrentValue(Math.floor(easeOut * targetValue));
      
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    
    requestAnimationFrame(step);
  }, [targetValue, duration]);

  return (
    <Text style={style}>
      {prefix}{currentValue.toLocaleString()}{suffix}
    </Text>
  );
}
