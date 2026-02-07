import express from "express";
import handleGetComplain, {
  handleFetchAllComplains,
  handleGetComplainCount,
  handleFetchComplain,
  handleChangeStatus
} from "../controllers/complain.js";
import { loggedInUserOnly } from "../middlewares/loggedInUserOnly.js";
import useAsync from "../../utils/useAsync.js";
import authorizedRoles from "../middlewares/authorizedRole.js";
const complainRouter = express.Router();
complainRouter
  .post("/", loggedInUserOnly, useAsync(handleGetComplain))

  .get("/count", loggedInUserOnly, useAsync(handleGetComplainCount))

  .get("/all", loggedInUserOnly,authorizedRoles("Admin"), useAsync(handleFetchAllComplains))

  .get("/:complainId", loggedInUserOnly,handleFetchComplain)
  .put('/status/:complainId',loggedInUserOnly,handleChangeStatus)
export default complainRouter;
