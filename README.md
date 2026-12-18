# Replica Atlas
[Open the illustrated planner](https://melvyncodes.github.io/infrastructure-as-code/). Drag desired capacity from two slots to five, review the three additions, then apply. Shrinking retires the highest numbered slots first. Refresh restores the browser exercise to two. Terraform starts from empty state on its first run.

## Run the local infrastructure lab
Install Terraform 1.6+ (1.x). From the checkout run:
```sh
terraform init
terraform plan -var="replicas=5" -out=change.tfplan
terraform apply change.tfplan
terraform output slots
terraform plan -var="replicas=5"
```
Expect slot-01 through slot-05, then no changes. To clean up only this lab's local records, run `terraform destroy` in the same checkout and review its confirmation. Each slot is a built-in terraform_data resource, a record tracked in local state. There are no virtual machines, external providers or network services to provision.

## Checks
Run `terraform fmt -check`, `terraform validate` and `terraform test` after init. Four Terraform cases cover default creation, growth, scale to zero and invalid fractional input. Run `node --test plan.test.mjs` for the browser model (Node 20+). Preview the page with `python -m http.server 8000 --bind 127.0.0.1` and visit http://localhost:8000. The website holds an independent in-memory illustration and cannot inspect or modify your Terraform state file.

## Design references
The separation between preview and apply follows [HashiCorp's plan tutorial](https://developer.hashicorp.com/terraform/tutorials/cli/plan). Per-slot identities and local lifecycle records follow [the terraform_data reference](https://developer.hashicorp.com/terraform/language/resources/terraform-data). The violet drafting sheet, capacity slider and labeled inventory tiles are original.
