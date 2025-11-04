#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { ProductApiStack110420251236 } from '../lib/cdk-stack';

const app = new cdk.App();
new ProductApiStack110420251236(app, 'ProductApiStack110420251236', {});
