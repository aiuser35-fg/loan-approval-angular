"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoanDecisionDto = exports.LoanRequestDto = void 0;
const class_validator_1 = require("class-validator");
class LoanRequestDto {
    applicantId;
    requestedAmount;
    creditScore;
    annualIncome;
    employmentStatus;
}
exports.LoanRequestDto = LoanRequestDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LoanRequestDto.prototype, "applicantId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], LoanRequestDto.prototype, "requestedAmount", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], LoanRequestDto.prototype, "creditScore", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], LoanRequestDto.prototype, "annualIncome", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['SALARIED', 'SELF_EMPLOYED', 'UNEMPLOYED', 'RETIRED']),
    __metadata("design:type", String)
], LoanRequestDto.prototype, "employmentStatus", void 0);
class LoanDecisionDto {
    applicantId;
    status;
    interestRate;
    reason;
}
exports.LoanDecisionDto = LoanDecisionDto;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LoanDecisionDto.prototype, "applicantId", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['APPROVED', 'REJECTED']),
    __metadata("design:type", String)
], LoanDecisionDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({ allowNaN: false, allowInfinity: false }),
    __metadata("design:type", Object)
], LoanDecisionDto.prototype, "interestRate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LoanDecisionDto.prototype, "reason", void 0);
//# sourceMappingURL=loan.dto.js.map