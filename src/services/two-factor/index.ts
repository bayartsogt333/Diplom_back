import http from "..";

namespace twoFactor {
  export const generateTwoFactor = () =>
    http.get<any>("two-factor/generate", {
      hasAuth: true,
    });

  export const confirmTwoFactor = (body: any) =>
    http.post<any>("two-factor/confirm", {
      hasAuth: true,
      body,
    });

  export const disableTwoFactor = (body: any) =>
    http.post<any>("two-factor/disable", {
      hasAuth: true,
      body,
    });
}

export default twoFactor;
