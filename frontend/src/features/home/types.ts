import type { IconName } from '@/shared/components/ui/Icon';

export interface ExpertiseItem {
  big: string;
  label: string;
  num: string;
  title: string;
  body: string;
  iconName: string;
}

export interface WorkflowItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  highlights: string[];
}

export type TabId = 'provider' | 'team' | 'audit';

export interface TabDef {
  id: TabId;
  label: string;
}

