# Changelog
## 1.33.2 (2021-10-20)
* [DEV-162](https://jira.finfactory.com/browse/DEV-162) - Fix rows duplication in search results

## 1.33.1 (2021-10-19)
* [DEV-162](https://jira.finfactory.com/browse/DEV-162) - Fix rows duplication in search results

## 1.33.0 (2021-05-27)

* NO_TICKET - Search - remove required getResult prop


## 1.32.0 (2021-03-10)

* LDB-35687 - Update react intl 


## 1.31.0 (2020-12-11)

* LDB-34543 - some loan applications is duplicated in the UW list 


## 1.30.0 (2020-12-03)

* LDB-34154 - improved update action/reducer for web sockets for underwriting


## 1.29.0 (2020-11-19)

* LDB-34154 - if ajust recieve empty object remove from result


## 1.28.0 (2020-11-12)

* LDB-33673 - add web sockets to applications list


## 1.27.0 (2020-08-20)
* [LDB-32108](https://jira.finfactory.com/browse/LDB-32108) - No results found icon is displayed during ListSearch data requesting

## 1.26.0 (2020-04-13)
* added ability to define button options in search component

## 1.25.0 (2020-03-19)
* Fix auto search when navigated back to Search.

## 1.24.0 (2020-03-05)
* Clear saved instances only when these are not used.
* Save new instance filters on initial load only when previous ones are not used.

## 1.23.0 (2020-03-03)
* Split initial values and instance values handling.
* Fix error when initial values were kept even when navigated away from the Search.

## 1.22.2 (2020-03-03)
* added export of resetSearchInstance action into index

## 1.22.1 (2020-02-21)
* Fix reset for Search type.

## 1.22.0 (2020-02-20)
* Fix search reset by preventing form refresh.

## 1.21.0 (2020-02-20)
* nvim Clear search instance filters on reset.

## 1.20.0 (2020-02-18)
* added ability to reset dynamic filter values

## 1.19.1 (2020-02-17)
* Fix reset filter button to work with reworked initial values.

## 1.19.0 (2020-02-14)
* Fix saving instances of filter.
* Fix saving of fulltext search value.

## 1.18.1 (2020-02-11)
* Call prepareSubmitData only just before submit,

## 1.18.0 (2020-02-10)
* Fix initial search filter values.

## 1.17.4 (2020-01-24)
* Fixed search reducer - get seached state ( PS-67 )

## 1.17.3 (2020-01-16)
* Add margin-top when there is no label for filter field

## 1.17.2 (2020-01-15)
* Fix search fields align
* Add aria-label attribute on fulltext search field

## 1.17.1 (2020-01-15)
* Fix creating nameMapping when there is no data

## 1.17.0 (2020-01-14)
* Add formName to search action, because of validations

## 1.16.0 (2019-12-26)
* added updateResult action

## 1.15.1 (2019-11-07)
* Fix finish search when no records are found.

## 1.15.0 (2019-10-31)
* Fix filtering/searching state when loading data.

## 1.14.0 (2019-10-24)
* added limitExceededLabel
* fixed limitExceedeMessage propType

## 1.13.1 (2019-10-23)
* Fixed: PropTypes.elementType for result component

## 1.13.0 (2019-07-11)
* Remove attributes with empty values before sending to server.

## 1.12.0 (2019-06-13)
* Disable canceling getResults requests when called close to each other

## 1.11.0 (2019-05-29)
* update platform-api and library-form dependencies

## 1.10.0 (2019-05-29)
* Prevent form refresh after search

## 1.9.0 (2019-04-24)
* props updated

## 1.8.0 (2019-03-22)
* Search min chars added into component's props

## 1.7.0 (2019-03-19)
* Add tests, remove appstore deps.

## 1.6.0 (2019-03-19)
* Add noAutofocus option.

## 1.5.1 (2019-03-04)
* Use dll lib

## 1.5.0 (2019-03-04)
* Generated Cosmos fixture added

## 1.4.0 (2019-02-22)
* Reset button fix

## 1.3.2 (2019-02-13)
* Update deprecated imports from ldb bo library.

## 1.3.1 (2019-02-13)
* Add missing dependencies of search.

## 1.3.0 (2019-02-13)
* Add no spacing option, fix eslint issues.

## 1.2.0 (2019-01-28)
* Filter button fix

## 1.2.0 (2019-01-28)
* Filter button fix

## 1.1.0 (2019-01-17)
* Styles: make container-result scroll

## 1.0.2 (2019-01-10)
* Fix search action params

## 1.0.1 (2019-01-10)
* Search get action fixed

## 1.0.0 (2019-01-10)
* Search moved from appstore.

