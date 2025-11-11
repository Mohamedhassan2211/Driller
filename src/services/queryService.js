import { request } from '@penta-b/ma-lib';

export const queryService = {
  queryFeature: (queryParams) => 
    request.post("/query/api/query/queryFeature", queryParams)
};
