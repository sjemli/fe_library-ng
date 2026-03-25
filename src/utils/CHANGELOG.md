# Changelog
## 2.9.0 (2021-05-12)
* [LDB-22207](https://jira.finfactory.com/browse/LDB-22207) - Adjust isInteger validation to conform java integer

## 2.8.0 (2021-01-06)

* LDB-34983 - error logging - fix logging when there is no data


## 2.7.0 (2020-12-03)
* [LDB-33873](https://jira.finfactory.com/browse/LDB-33873) - Add library state getter

## 2.6.0 (2020-11-27)

* LDB-34457 - Added api selector creator


## 2.5.0 (2020-11-18)

* Added react hook to get element size


## 2.4.0 (2020-07-27)
* [LDB-31669](https://jira.finfactory.com/browse/LDB-31669) - IsToday validation

## 2.3.0 (2020-07-27)

* Add useSelector hook with default shallow equal comparation


## 2.2.0 (2020-07-21)
* [LDB-30893](https://jira.finfactory.com/browse/LDB-30893) - add utils for saving websocket related data in api state object

## 2.1.0 (2020-06-09)
* [LDB-29878](https://jira.finfactory.com/browse/LDB-29878) - Update use fetch data hook
* Add equalityFn support

## 2.0.3 (2020-05-26)
* Get back index.js exports due to conflicts in old modules

## 2.0.2 (2020-04-29)
* Revert remove index.js completly

## 2.0.1 (2020-04-29)
* Remove index.js completly

## 2.0.0 (2020-04-28)
* Update useFetchData to new format
* Remove index.js exports

## 1.50.0 (2020-04-20)
* Added configuration for storage type (IMP-269)

## 1.49.0 (2020-04-09)
* Update useFetchData to new structure

## 1.48.0 (2020-04-08)
* Add shallowCompare util function.

## 1.47.1 (2020-04-07)
* Fix reducer structure creator

## 1.47.0 (2020-04-03)
* Create generateApiStateStructure
* Add api state structure

## 1.46.0 (2020-04-01)
* Add new ERROR_CATEGORY for router

## 1.45.0 (2020-03-30)
* [LDB-27922](https://jira.finfactory.com/browse/LDB-27922) - new date range validation, when both of the dates are required

## 1.44.0 (2020-03-27)
* ReducerLocationInjector moved to utils

## 1.43.0 (2020-03-24)
* [LDB-27634](https://jira.finfactory.com/browse/LDB-27634) - Fix date range validator for same date.

## 1.42.1 (2020-03-23)
* HOTFIX - fixed re-rendering

## 1.42.0 (2020-03-20)
* Fix date range validator.
* Remove conditional hook.

## 1.41.0 (2020-03-06)
* Fix date range validation.

## 1.40.0 (2020-03-03)
* Update date range validators.

## 1.39.0 (2020-03-02)
* Added hook for fetch data from MW and get them back by selector (DB-27052)

## 1.38.0 (2020-02-10)
* Removed deviceId.

## 1.37.0 (2020-01-06)
* Mask JWT token in reportError function

## 1.36.0 (2019-12-03)
* Add period arg to date validators.

## 1.35.0 (2019-11-26)
* New codelists support

## 1.34.0 (2019-10-04)
* Added range function.

## 1.33.0 (2019-09-05)
* Remove location query params from reportError function

## 1.32.0 (2019-08-21)
* Add padEnd and normalize decimals formatter

## 1.31.0 (2019-08-21)
* added exludeProps to object utils

## 1.30.0 (2019-08-15)
* Add isMoment to time utils

## 1.29.0 (2019-08-06)
* update validator to validate number using Decimal.js

## 1.28.1 (2019-07-31)
* Fix wrong jsDoc in validations
* Remove not used condition

## 1.28.0 (2019-07-31)
* padNumber utils to nativ function

## 1.27.0 (2019-07-25)
* Allow rowSpan for table cell

## 1.26.0 (2019-07-22)
* Added apiStatePropType

## 1.25.1 (2019-07-11)
* Extend tests for removeAttributeWithEmptyValues to cases with numbers and booleans and fix the behaviour.

## 1.25.0 (2019-07-11)
* Add removeAttributesWithEmptyValues util function in object utils.

## 1.24.0 (2019-07-09)
* Fix lenght validations for number inputs

## 1.23.0 (2019-05-11)
* added disabledDateAfter input util

## 1.22.0 (2019-05-06)
* Fix date range picker validations.

## 1.21.0 (2019-04-25)
* Add new validations for DateRangePicker componet:
* - isDateRangeBeforeDate, isDateRangeBeforeOrSameDate, isDateRangeAfterDate, isDateRangeAfterOrSameDate

## 1.20.0 (2019-03-26)
* New validation maxAllowedDecimals - maximal number of allowed decimals
* New validation validateByRegExo
* New validation maxBigValue - validation for big number

## 1.19.0 (2019-03-19)
* Use updated API CANCELED constant.

## 1.18.1 (2019-03-18)
* remove common deps

## 1.17.0 (2019-02-27)
* Copy to clipboard utility added

## 1.16.0 (2019-01-31)
* Fix storage tests
* Add new isEmpty util for object

## 1.15.0 (2019-01-23)
* 'isFilesAmountGreaterThan' validation added

## 1.14.0 (2019-01-17)
* Add helper function for get module state.
* Add helper function get reducer state.
* Add handleActions helper function for reducer.
* Update joinRelativeUrl to filter invalid input.

## 1.13.0 (2019-01-03)
* Added tests for bem utils

## 1.12.0 (2018-12-05)
* Rename closedPossibleDate to closestPossibleDate in time utils

## 1.11.0 (2018-12-03)
* Add seconds to time mask

## 1.10.0 (2018-11-30)
* Add new utils function to time utils
* Find clossest posible date - use getDisableDate from clendar component and find possible date

## 1.9.2 (2018-11-29)
* Fix wrong isSameAsOneOfDates validation

## 1.9.1 (2018-11-29)
* Return back day precision for date validations

## 1.9.0 (2018-11-29)
* Add new date validation isSameDate - Test date is same like tested date
* Add new date validation isSameAsOneOfDates - Test date is same like one of list of dates
* Fix date validations momentjs queries

## 1.8.0 (2018-11-15)
* Update showOrEmpty function to eval false and 0 as valid values.

