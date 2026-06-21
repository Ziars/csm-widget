import { NodeOperatorId } from '@lidofinance/lido-csm-sdk';
import {
  callSurvey,
  endpoints,
  surveyRequest,
  useOperatorKey,
  usePublicSurvey,
} from 'modules/surveys-sdk';
import { openIndex } from 'modules/surveys-sdk/generated';
import type { FilledDto } from 'modules/surveys-sdk/generated';

export const useSurveysFilled = (
  nodeOperatorId: NodeOperatorId | undefined,
) => {
  const operatorKey = useOperatorKey(nodeOperatorId);
  const path = operatorKey ? endpoints.publicSummary(operatorKey) : null;

  return usePublicSurvey<FilledDto>(path, ({ signal }) =>
    callSurvey(() =>
      openIndex({
        ...surveyRequest(undefined, signal),
        path: { nodeOperatorId: operatorKey as string },
      }),
    ),
  );
};
