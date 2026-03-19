import REQUEST from './axios';
import ROUTES from '../Constants/Routes.json';

export const planService = {
  createPlan(payload) {
    return REQUEST.post(ROUTES.PLAN.CREATE, payload);
  },

  getHistory() {
    return REQUEST.get(ROUTES.PLAN.HISTORY);
  },
};
