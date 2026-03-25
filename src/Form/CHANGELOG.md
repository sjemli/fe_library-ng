# Changelog
## 3.0.0 (2020-08-06)

* LDB-31828 - Update imports from Form and GeneratedForm


## 2.2.0 (2020-07-27)

* LDB-31413 - update checkbox-group version


## 2.1.0 (2020-05-28)
* [LDB-28890](https://jira.finfactory.com/browse/LDB-28890) - Add backwards compatibility for direct import of GeneratedForm

## 2.0.0 (2020-05-28)
* [LDB-28890](https://jira.finfactory.com/browse/LDB-28890) - merge library-form and fe_form

## 1.43.0 (2020-05-18)
* [LDB-29386](https://jira.finfactory.com/browse/LDB-29386) - Create form hooks

## 1.42.1 (2020-05-13)
* Add forgotten deps

## 1.42.0 (2020-04-02)
* Add dateNowPicker and dateTimeNowPicker to field types
* Update defaultFieldsValidationRunner to accept allowNull value

## 1.41.0 (2020-03-30)
* [LDB-27922](https://jira.finfactory.com/browse/LDB-27922) - new date range validator, when both of the dates are required

## 1.40.0 (2020-03-30)
* Add FormattedFormText to GeneratedForm

## 1.39.0 (2020-03-27)
* Move ReducerLocationInjector to utils

## 1.38.0 (2020-03-20)
* Allow pass validation as object (not string only)

## 1.38.0 (2020-03-20)
* Allow pass validation as object (not string only)

## 1.37.0 (2020-03-17)
* Removed deprecated warning

## 1.36.1 (2020-02-19)
* [LDB-26481](https://jira.finfactory.com/browse/LDB-26481) - Fix problem with stop submitting and dirty setting

## 1.36.0 (2020-02-12)
* Add DateTimePicker to GeneratedForm

## 1.35.1 (2020-02-11)
* Add range to generated forms

## 1.35.0 (2019-12-18)
* Export run validation function and write new validation runner foe validate form wirh fields

## 1.34.1 (2019-12-09)
* Circular dependency fixed

## 1.34.0 (2019-12-03)
* Add period and min/max date format arguments for date validators.

## 1.33.0 (2019-11-28)
* Added SelectPicker field type for generated form

## 1.32.1 (2019-11-28)
* Comment code from future :)

## 1.32.0 (2019-11-28)
* Create generator for set validation on models

## 1.31.0 (2019-11-12)
* check action type in middleware
* update dependencies

## 1.30.0 (2019-10-04)
* Merge form validation messages.

## 1.29.1 (2019-09-25)
* HOTFIX - remove rights for loan navigation 

## 1.29.0 (2019-08-19)
* Fix validation messages for maxValue and minValue

## 1.28.0 (2019-07-24)
* Update isPositiveValue validator

## 1.27.0 (2019-05-29)
* Update platform-api dependency

## 1.26.0 (2019-05-29)
* Update yarn.lock

## 1.25.0 (2019-05-29)
* Call refresh action after successful form submit

## 1.24.0 (2019-05-06)
* Fix middleware to pass actions through.

## 1.23.0 (2019-04-25)
* Add new validations for DateRangePicker componet
* isDateRangeBeforeDate, isDateRangeBeforeOrSameDate, isDateRangeAfterDate, isDateRangeAfterOrSameDate

## 1.22.0 (2019-03-26)
* New validator maxAllowedDecimals - maximal number of allowed decimals
* New validator validateByRegExp
* New validator maxBigValue - validation for big number

## 1.21.0 (2019-03-21)
* Update error logging to kibana

## 1.20.0 (2019-03-21)
* Update validationError from appstore.

## 1.19.1 (2019-03-20)
* Fix middleware to work with legacy api.

## 1.19.0 (2019-03-19)
* Move updated form middleware from appstore.

## 1.18.0 (2019-03-04)
* Generated Cosmos fixture added

## 1.17.0 (2019-01-25)
* Add isBusinessValidation util function for checking if response is business MW validation.

## 1.16.0 (2019-01-23)
* 'isFilesAmountGreaterThan' validator added

## 1.15.1 (2019-01-07)
* Fix validation middleware incompatibilities with new platform/api.

## 1.15.0 (2019-01-04)
* Add form middleware from appstore.

## 1.14.0 (2018-12-12)
* Add iban dependency

## 1.13.0 (2018-12-12)
* Added IBAN field type for generated form
* Added options for MoneyModel in generated form

## 1.12.0 (2018-11-29)
* Add addReducerLocation hoc.

## 1.11.2 (2018-11-29)
* Fix exporting FORM_REDUCER_LOCATION constant.

## 1.11.1 (2018-11-29)
* Remove shame code

## 1.11.0 (2018-11-29)
* Register new date validation - isSameDate, isSameAsOneOfDates

## 1.10.0 (2018-11-27)
* Add CheckboxGroup to generated table and add isValidFormField util.

## 1.9.0 (2018-11-23)
* Filter invalid fields in GeneratedForm.

## 1.8.0 (2018-11-22)
* GeneratedForm will send all formOptions to Form

## 1.7.0 (2018-11-21)
* Add number type to GeneratedForm fieldTypes.

## 1.6.0 (2018-11-06)
* Add new validator for Money model component

## 1.5.0 (2018-11-01)
* Move MoneyModel from ldb-bo-library to library package

## 1.4.0 (2018-10-31)
* Pass options to radio in GeneratedForm, update RadioGroupGenerator

