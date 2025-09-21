import { type ComponentConfig } from './GridContext';
import { Button, Input, TextArea } from './components';

// test config
export const componentTypes: ComponentConfig[] = [
  { type: 'Button', label: 'Button', defaultContent: <Button onClick={() => alert('Button clicked!')}>Click Me</Button> },
  { type: 'Input', label: 'Input', defaultContent: <Input value="" onChange={() => { }} /> },
  { type: 'TextArea', label: 'TextArea', defaultContent: <TextArea value="" onChange={() => console.log()} /> }
];

export type Comp = typeof componentTypes[number]['type'];