import MedicationCard from '../MedicationCard';
import { medications } from '@shared/schema';

export default function MedicationCardExample() {
  return (
    <MedicationCard 
      medication={medications[0]}
      onSearchAgain={() => console.log('Search again clicked')}
    />
  );
}
