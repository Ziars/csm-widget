import type {
  ContactDto,
  DelegateResponseDto,
  DelegatesListResponseDto,
  ExperienceDto,
  HowDidYouLearnCsmDto,
  KeysDto,
  MyDelegationsDto,
  SetupResponseDto,
} from 'modules/surveys-sdk/generated';

// These alias the REQUEST DTOs — the shapes the survey forms submit. The GET
// responses are the matching `*ResponseDto` supersets (extra createdAt/updatedAt);
// the read transforms only touch the shared fields, so the extra ones are ignored.
export type Contact = ContactDto;

export type Experience = ExperienceDto;

export type HowDidYouLearnCsm = HowDidYouLearnCsmDto;

// `left` (keys not yet assigned to a setup) is a client-side derivation:
// the wire `KeysDto` only carries `{ filled, total }`. Computed at the
// `setups/keys` call sites via `transformIncoming`.
export type SetupsKeys = KeysDto & {
  left: number;
};

// Domain (form-facing) shape: `mevMinBidWei` is a bigint in the form,
// serialized to/from the wire string by survey-setup/transform.
export type Setup = Omit<SetupResponseDto, 'mevMinBidWei'> & {
  mevMinBidWei?: bigint;
};

// Wire (response) shape with `mevMinBidWei` as a string.
export type SetupRaw = SetupResponseDto;

export type Delegate = DelegateResponseDto;

export type DelegatesResponse = DelegatesListResponseDto;

export const MAX_DELEGATES = 5;

export type DelegatedOperatorsResponse = MyDelegationsDto;
