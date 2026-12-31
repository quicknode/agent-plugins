# IPFS

Content-addressed file storage. The address (CID) is a hash of the content, so the content behind a CID can never change.

## How to think about it

- **Upload** adds content and pins it. **Pin** keeps content that already has a CID. Content with no pin can disappear.
- **Gateway** serves a CID over HTTP, for browsers and marketplaces.
- NFT metadata needs an order: upload the images, put their CIDs in the metadata, upload the metadata, then set the token URI.

Use IPFS for NFT media and public files that must be verifiable. Use normal object storage for private files or files that change. Anyone with the CID can read the content, so never upload secrets.

## Read first

- Index: https://www.quicknode.com/docs/ipfs/llms.txt
- Overview: https://www.quicknode.com/docs/ipfs.md
- Exact request fields: https://www.quicknode.com/docs/openapi/ipfs.openapi.json
- Plan limits: https://www.quicknode.com/pricing.md

## Minimal example

```bash
curl "https://api.quicknode.com/ipfs/rest/v1/s3/put-object" \
  -H "x-api-key: $QUICKNODE_API_KEY" \
  --form 'Body=@"./image.png"' \
  --form 'Key="image.png"' \
  --form 'ContentType="image/png"'
```

The CID is in `pin.cid` of the response.

## Easy to get wrong

- Use `ipfs://<CID>` in on-chain metadata, not a gateway URL. A gateway can change, a CID cannot.
- Upload from a server. An API key in browser code is public.
- `requestId` identifies the pin in the API. The CID identifies the content. Get, update, and delete use `requestId`. The upload response spells it `requestid`.
- The API uploads one file at a time, and each file gets its own CID. A contract that uses `baseURI` + token ID needs one folder CID. Build the folder with an IPFS tool and pin its CID, or store a full URI for each token.
- Deleting a pin can break live NFTs. Confirm with the user first.
