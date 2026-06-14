const { Router } = require("express");
const {
  get_all_loan_applications,
  get_a_loan_application,
  create_a_loan_application,
  delete_loan_application,
} = require("../controllers/loanController");
const { requireAuth } = require("../middlewares/auth");

const router = Router();

router.post("/loan-application", create_a_loan_application);
router.get("/get-loan-applications", requireAuth, get_all_loan_applications);
router.get(
  "/get-loan-application/:loanApplicationId",
  requireAuth,
  get_a_loan_application
);
router.delete(
  "/delete-loan-application/:loanApplicationId",
  delete_loan_application
);

module.exports = router;
