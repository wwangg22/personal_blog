import { SSTConfig } from "sst";
import { Config, NextjsSite, Bucket, Table } from "sst/constructs";
import { Certificate } from "aws-cdk-lib/aws-certificatemanager";

export default {
  config(_input) {
    return {
      name: "personal-blog",
      region: "us-east-1",
    };
  },
  stacks(app) {


    app.stack(function Site({ stack }) {
      const bucket = new Bucket(stack, "publix");

      const table = new Table(stack, "onetab", {
        fields: {
          PK: "string",
          SK: "string"
        },
        primaryIndex: { partitionKey: "PK", sortKey: "SK" },
      });
      const JWT_TOKEN = new Config.Secret(stack, "JWT_SECRET_TOKEN");

      // wwang22.com is only attached to the live stage. The certificate and the
      // Route 53 records already exist (created by hand), so reuse the certificate
      // and use external-domain mode to leave DNS alone.
      const customDomain = stack.stage === "niudbb12" ? {
        domainName: "wwang22.com",
        alternateNames: ["www.wwang22.com"],
        isExternalDomain: true,
        cdk: {
          certificate: Certificate.fromCertificateArn(
            stack,
            "cert",
            "arn:aws:acm:us-east-1:341225489607:certificate/db6cdf3c-95f8-40a7-b57f-788247e66c8c"
          ),
        },
      } : undefined;

      const site = new NextjsSite(stack, "site",{
        bind: [bucket, table, JWT_TOKEN],
        customDomain,
      });

      stack.addOutputs({
        SiteUrl: site.url,
      });
    });
  },
} satisfies SSTConfig;
