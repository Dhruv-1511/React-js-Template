import { get } from "lodash";
import ServerCall from "../serverCall";

const login = async (userSignInRequest) => {
  const { email, password } = userSignInRequest;

  try {
    const response = await ServerCall.post(
      `/auth/login?email=${email}&password=${password}`
    );
    const data = get(response, "data", null);

    if (data) {
      setDataToLocal(data);
    }
    return response;
  } catch (error) {
    throw error;
  }
};

const setDataToLocal = (data) => {
  const id = data.apiresponse.data.id;
  const email = data.apiresponse.data.email;
  const token = data.apiresponse.data.token;
  const username = data.apiresponse.data.username;
  const role = data.apiresponse.data.role;

  const userProfile = {
    token,
    email,
    username,
    id,
    role,
  };
  localStorage.setItem("eternify-web-store", JSON.stringify(userProfile));
};

const AuthenticationService = {
  login,
};

export default AuthenticationService;
