import { EMPTY, LIMIT, TOO_LONG } from "../constants/meeting.constants";

export const validateMeeting = (text: string) =>
  !text.trim() ? EMPTY : text.length > LIMIT ? TOO_LONG : "";
