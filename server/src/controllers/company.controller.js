import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

import {
  createCompany,
  getAllCompanies,
  getCompanyById,
} from "../services/company.service.js";

export const createCompanyController = asyncHandler(
  async (req, res) => {
    const company = await createCompany(
      req.body,
      req.user._id
    );

    return res.status(201).json(
      new ApiResponse(
        201,
        company,
        "Company created successfully"
      )
    );
  }
);

export const getAllCompaniesController =
  asyncHandler(async (req, res) => {
    const companies = await getAllCompanies();

    return res.status(200).json(
      new ApiResponse(
        200,
        companies,
        "Companies fetched successfully"
      )
    );
  });

  export const getCompanyByIdController =
  asyncHandler(async (req, res) => {
    const company = await getCompanyById(
      req.params.id
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        company,
        "Company fetched successfully"
      )
    );
  });