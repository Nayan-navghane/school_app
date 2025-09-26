import StatsCard from '../StatsCard';
import { GraduationCap } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <StatsCard
      title="Total Students"
      value={1247}
      description="Active enrolled students"
      icon={GraduationCap}
      trend={{ value: 12, isPositive: true }}
    />
  );
}