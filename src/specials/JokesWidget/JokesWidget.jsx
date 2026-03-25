
import React, { PureComponent } from 'react'

import Widget from '@leveris/library-widget'
import Button from '@leveris/library-button'

const BLOCK_NAME = 'jokes-widget'

/**
 * Widget with random joke
 */
export default class JokesWidget extends PureComponent {

  state = {
    joke: '',
  }

  /**
   * Load jokes list
   */
  componentDidMount() {
    this.loadData(this.props)
  }

  /**
   * Load data
   */
  loadData() {
    fetch('https://api.icndb.com/jokes/random?limitTo=[nerdy]')
      .then((response) => {
        return response.json()
      })
      .then((json) => {
        const {
          value: {
            joke = ''
          } = {}
        } = json
        this.setState({
          joke: String(joke),
        })
      })
  }


  /**
   * Renderer
   * @return {ReactElement}
   */
  render() {
    return (
      <Widget
        className={BLOCK_NAME}
        title={'Jokes'}
        loading={this.state.joke === ''}
        modifiers={[
          Widget.WIDTH_MODIFIER[3],
          Widget.SCROLLABLE,
        ]}
        footerButtons={(
          <Button
            option={Button.BUTTON_OPTIONS.PRIMARY}
            onClick={() => {this.loadData()}}
          >
            {'Next one'}
          </Button>
        )}
      >
        <div>{this.state.joke}</div>
      </Widget>
    )
  }
}

