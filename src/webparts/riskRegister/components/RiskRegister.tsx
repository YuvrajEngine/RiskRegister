import * as React from 'react';
import { HashRouter, Route, Switch, Redirect } from 'react-router-dom';
import type { IRiskRegisterProps } from './IRiskRegisterProps';
import RiskRegisterLanding from '../components/Pages/RIskRegisterLanding';

export default class RiskRegister extends React.Component<IRiskRegisterProps> {
  public render(): React.ReactElement<IRiskRegisterProps> {
    return (
      <HashRouter>
        <Switch>
          <Route
            exact
            path="/RiskRegisterLanding"
            render={() => <RiskRegisterLanding {...this.props} />}
          />
          <Redirect from="/" to="/RiskRegisterLanding" />
        </Switch>
      </HashRouter>
    );
  }
}