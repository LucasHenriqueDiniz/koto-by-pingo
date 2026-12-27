import type { MaterialIconName } from '../ui/MaterialIcon';

/** A way to practise, as it is offered in a list. */
export interface ModeRow<Id extends string> {
  id: Id;
  icon: MaterialIconName;
  title: string;
  description: string;
}
