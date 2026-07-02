import Company from "../models/Company.js";
import ApiError from "../utils/ApiError.js";

export const createCompany = async (companyData, ownerId) => {
  const existingCompany = await Company.findOne({
    name: companyData.name,
  });

  if (existingCompany) {
    throw new ApiError(400, "Company already exists");
  }

  const company = await Company.create({
    ...companyData,
    owner: ownerId,
  });

  return company;
};

export const getAllCompanies = async () => {
  const companies = await Company.find()
    .populate("owner", "fullName email")
    .sort({ createdAt: -1 });

  return companies;
};

export const getCompanyById = async (companyId) => {
  const company = await Company.findById(companyId)
    .populate("owner", "fullName email avatar");

  if (!company) {
    throw new ApiError(404, "Company not found");
  }

  return company;
};