import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type FilterType = "all" | "incomplete" | "completed";

interface FilterTabsProps {
  value: FilterType;
  onChange: (value: FilterType) => void;
}

export function FilterTabs({ value, onChange }: FilterTabsProps) {
  return (
    <Tabs value={value} onValueChange={(val) => onChange(val as FilterType)}>
      <TabsList>
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="incomplete">Incomplete</TabsTrigger>
        <TabsTrigger value="completed">Completed</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
