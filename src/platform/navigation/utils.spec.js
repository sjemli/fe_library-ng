/* global expect */
import React from 'react'
// import { fromJS } from 'immutable'

import { createStructuredMenu } from './utils'

const basicData = [
  {
    id: 'administration',
    link: 'administration',
    module: 'ldb_bo_administration',
    title: <span>{'administration'}</span>,
    // priority: 200,
    rights: [null, null],
    url: '/operator/administration',
  },
  {
    id: 'singleViewOfCustomer',
    link: 'singleViewOfCustomer',
    module: 'ldb_single_view_of_customer',
    title: <span>{'singleViewOfCustomer'}</span>,
    // priority: 200,
    rights: ['PARTY-BO', 'applicationAccess'],
    url: '/operator/svc',
  },
]
const basicExpected = basicData

const withParentData = [
  {
    id: 'administration',
    link: 'administration',
    module: 'ldb_bo_administration',
    title: <span>{'administration'}</span>,
    rights: [null, null],
    url: '/operator/administration',
  },
  {
    id: 'singleViewOfCustomer',
    link: 'singleViewOfCustomer',
    module: 'ldb_single_view_of_customer',
    title: <span>{'singleViewOfCustomer'}</span>,
    rights: ['PARTY-BO', 'applicationAccess'],
    url: '/operator/svc',
  },
  {
    id: 'deposits',
    link: 'deposits',
    module: 'gen_bo_deposit',
    title: <span>{'deposits'}</span>,
    rights: ['MW-DEPOSIT-BO', 'r_Deposits'],
    parent: 'singleViewOfCustomer',
    url: '/operator/deposits',
  },
]
const withParentExpected = [
  {
    id: 'administration',
    link: 'administration',
    module: 'ldb_bo_administration',
    title: <span>{'administration'}</span>,
    rights: [null, null],
    url: '/operator/administration',
  },
  {
    id: 'singleViewOfCustomer',
    link: 'singleViewOfCustomer',
    module: 'ldb_single_view_of_customer',
    title: <span>{'singleViewOfCustomer'}</span>,
    rights: ['PARTY-BO', 'applicationAccess'],
    url: '/operator/svc',
    _children: [
      {
        id: 'deposits',
        link: 'deposits',
        module: 'gen_bo_deposit',
        title: <span>{'deposits'}</span>,
        rights: ['MW-DEPOSIT-BO', 'r_Deposits'],
        parent: 'singleViewOfCustomer',
        url: '/operator/deposits',
      },
    ],
  },
]

const withNotPresentParentData = [
  {
    id: 'administration',
    link: 'administration',
    module: 'ldb_bo_administration',
    title: <span>{'administration'}</span>,
    priority: 700,
    rights: [null, null],
    url: '/operator/administration',
  },
  {
    id: 'deposits',
    link: 'deposits',
    module: 'gen_bo_deposit',
    title: <span>{'deposits'}</span>,
    priority: 1000,
    rights: ['MW-DEPOSIT-BO', 'r_Deposits'],
    parent: 'notValidParent',
    url: '/operator/deposits',
  },
]
const withNotPresentParentExpected = [
  {
    id: 'administration',
    link: 'administration',
    module: 'ldb_bo_administration',
    title: <span>{'administration'}</span>,
    priority: 700,
    rights: [null, null],
    url: '/operator/administration',
  },
]

const definedBeforeParentData = [
  {
    id: 'deposits',
    link: 'deposits',
    module: 'gen_bo_deposit',
    title: <span>{'deposits'}</span>,
    rights: ['MW-DEPOSIT-BO', 'r_Deposits'],
    parent: 'singleViewOfCustomer',
    url: '/operator/deposits',
  },
  {
    id: 'administration',
    link: 'administration',
    module: 'ldb_bo_administration',
    title: <span>{'administration'}</span>,
    rights: [null, null],
    url: '/operator/administration',
  },
  {
    id: 'singleViewOfCustomer',
    link: 'singleViewOfCustomer',
    module: 'ldb_single_view_of_customer',
    title: <span>{'singleViewOfCustomer'}</span>,
    rights: ['PARTY-BO', 'applicationAccess'],
    url: '/operator/svc',
  },
]
const definedBeforeParentExpected = withParentExpected

const simpleData = [{
  id: 't1',
}, {
  id: 't2',
  parent: 't1',
}, {
  id: 't3',
  parent: 't4',
}, {
  id: 't4',
  parent: 't2',
}, {
  id: 'o1',
  parent: 'o2',
}, {
  id: 'o2',
  parent: 't1',
}]
const simpleExpected = [{
  id: 't1',
  _children: [{
    id: 't2',
    parent: 't1',
    _children: [{
      id: 't4',
      parent: 't2',
      _children: [{
        id: 't3',
        parent: 't4',
      }],
    }],
  }, {
    id: 'o2',
    parent: 't1',
    _children: [{
      id: 'o1',
      parent: 'o2',
    }],
  }],
}]

const sortingData = [{
  id: 't2',
  priority: 10,
}, {
  id: 't1',
  priority: 1,
}, {
  id: 'ta1',
  parent: 't1',
}, {
  id: 'ta2',
  parent: 't1',
}, {
  id: 'tb1',
  parent: 'ta2',
  priority: 3,
}, {
  id: 'tb2',
  parent: 'ta2',
  priority: 2,
}, {
  id: 'tb3',
  parent: 'ta2',
  priority: 1,
}]
const sortingExpected = [
  {
    'id': 't1',
    'priority': 1,
    '_children': [{
      'id': 'ta1',
      'parent': 't1',
    },
    {
      'id': 'ta2',
      'parent': 't1',
      '_children': [
        {
          'id': 'tb3',
          'parent': 'ta2',
          'priority': 1,
        },
        {
          'id': 'tb2',
          'parent': 'ta2',
          'priority': 2,
        },
        {
          'id': 'tb1',
          'parent': 'ta2',
          'priority': 3,
        },
      ],
    }],
  },
  {
    'id': 't2',
    'priority': 10,
  },
]

describe('@leveris/platform-navigation/utils', () => {
  describe('createStructuredMenu', () => {
    it('Empty array', () => {
      expect(createStructuredMenu([])).toEqual([])
    })
    it('Basic menu', () => {
      expect(createStructuredMenu(basicData)).toEqual(basicExpected)
    })
    it('Simple structure', () => {
      expect(createStructuredMenu(simpleData)).toEqual(simpleExpected)
    })
    it('Menu with parent', () => {
      expect(createStructuredMenu(withParentData)).toEqual(withParentExpected)
    })
    it('Menu with not exist parent', () => {
      expect(createStructuredMenu(withNotPresentParentData)).toEqual(withNotPresentParentExpected)
    })
    it('Menu with link to parent before parent is defined', () => {
      expect(createStructuredMenu(definedBeforeParentData)).toEqual(definedBeforeParentExpected)
    })
    it('Sorting', () => {
      expect(createStructuredMenu(sortingData)).toEqual(sortingExpected)
    })
  })
})

