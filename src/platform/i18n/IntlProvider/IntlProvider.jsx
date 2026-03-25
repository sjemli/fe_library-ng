import { IntlProvider } from 'react-intl'
import { connect } from 'react-redux'

import { intlProviderSelector } from './selectors'

export default connect(intlProviderSelector)(IntlProvider)
