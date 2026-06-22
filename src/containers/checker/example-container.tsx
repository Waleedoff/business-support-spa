import { Button } from "src/components/common/Button";
import ComponentLoader from "src/components/common/componentLoader";
import {
  ColorsEnum,
  SizesEnum,
  VariantsEnum,
} from "src/core/enums/BusinessSupport.enum";

export default function ExampleContainer() {
  return (
    <div className="flex gap-6 p-10">
      <ComponentLoader color={ColorsEnum.Primary} />
      <Button
        size={SizesEnum.Medium}
        variant={VariantsEnum.Filled}
        color={ColorsEnum.Primary}
      >
        submit
      </Button>
    </div>
  );
}
